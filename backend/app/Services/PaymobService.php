<?php

namespace App\Services;

use App\Enums\PaymentStatus;
use App\Models\Order;
use App\Models\Transaction;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * Paymob (Accept) integration.
 *
 * Flow:
 *   1. authenticate()        -> API auth token
 *   2. createOrder()         -> merchant order id
 *   3. createPaymentKey()    -> payment token
 *   4. iframeUrl()           -> hosted checkout iframe the customer is redirected to
 *
 * Webhook: verifySignature() MUST pass before any order is marked paid.
 * Order status is ONLY updated from the verified webhook, never from a
 * frontend redirect.
 */
class PaymobService
{
    private const BASE_URL = 'https://accept.paymob.com/api';

    /**
     * Step 1: exchange the API key for a temporary auth token.
     */
    public function authenticate(): string
    {
        try {
            $response = Http::timeout(15)->post(self::BASE_URL.'/auth/tokens', [
                'api_key' => config('paymob.api_key'),
            ]);
        } catch (ConnectionException|RequestException $e) {
            Log::error('Paymob auth unreachable', ['error' => $e->getMessage()]);
            throw new RuntimeException('Unable to reach the payment gateway.');
        }

        if ($response->failed()) {
            Log::error('Paymob auth failed', ['status' => $response->status(), 'body' => $response->body()]);
            throw new RuntimeException('Unable to authenticate with the payment gateway.');
        }

        return (string) $response->json('token');
    }

    /**
     * Steps 2-4: create a merchant order, payment key and return the
     * hosted-checkout iframe URL for a given order.
     */
    public function initiate(Order $order): array
    {
        $authToken = $this->authenticate();

        // Step 2: register the merchant order.
        $merchantOrder = Http::post(self::BASE_URL.'/ecommerce/orders', [
            'auth_token' => $authToken,
            'delivery_needed' => false,
            'amount_cents' => $this->toCents($order->total),
            'currency' => config('paymob.currency'),
            'merchant_order_id' => $order->id,
            'items' => $order->items->map(fn ($item) => [
                'name' => $item->product->name,
                'amount_cents' => $this->toCents($item->price),
                'description' => $item->variant?->name ?? $item->product->name,
                'quantity' => $item->quantity,
            ])->values()->toArray(),
        ]);

        if ($merchantOrder->failed()) {
            Log::error('Paymob order creation failed', ['status' => $merchantOrder->status(), 'body' => $merchantOrder->body()]);
            throw new RuntimeException('Unable to create the payment order.');
        }

        // Step 3: build the payment key bound to this exact order + amount.
        $paymentKey = Http::post(self::BASE_URL.'/acceptance/payment_keys', [
            'auth_token' => $authToken,
            'amount_cents' => $this->toCents($order->total),
            'expiration' => 3600,
            'order_id' => $merchantOrder->json('id'),
            'billing_data' => [
                'apartment' => 'N/A',
                'email' => 'customer@example.com',
                'floor' => 'N/A',
                'first_name' => 'Customer',
                'street' => $order->shipping_address,
                'building' => 'N/A',
                'phone_number' => $order->whatsapp_number ?? '0000000000',
                'shipping_method' => 'PKG',
                'postal_code' => 'N/A',
                'city' => 'Cairo',
                'country' => 'EG',
                'last_name' => 'Ezz Agency',
                'state' => 'Cairo',
            ],
            'currency' => config('paymob.currency'),
            'integration_id' => config('paymob.integration_id'),
        ]);

        if ($paymentKey->failed()) {
            Log::error('Paymob payment key failed', ['status' => $paymentKey->status(), 'body' => $paymentKey->body()]);
            throw new RuntimeException('Unable to prepare the payment session.');
        }

        $token = $paymentKey->json('token');

        return [
            'iframe_url' => sprintf(
                'https://accept.paymob.com/api/acceptance/iframes/%d?payment_token=%s',
                config('paymob.iframe_id'),
                $token,
            ),
            'payment_token' => $token,
        ];
    }

    /**
     * Verify the HMAC signature of a webhook payload.
     *
     * Paymob computes: hash_hmac('sha512', concat(values of all POST
     * fields in body order, excluding 'hmac'), HMAC secret).
     * The body must be parsed raw (form-encoded) to preserve the order.
     */
    public function verifySignature(string $rawBody): bool
    {
        if ($rawBody === '') {
            return false;
        }

        parse_str($rawBody, $fields);

        $values = [];
        foreach ($fields as $key => $value) {
            if ($key === 'hmac') {
                continue;
            }
            $values[] = (string) $value;
        }

        $expected = hash_hmac('sha512', implode('', $values), config('paymob.hmac_secret'));

        return hash_equals($expected, $fields['hmac'] ?? '');
    }

    /**
     * Process a verified webhook. Only 'transaction_updated' events are
     * interesting; success=true for a card payment marks the order paid.
     */
    public function handleWebhook(array $data): void
    {
        $type = $data['type'] ?? null;
        $obj = $data['obj'] ?? [];

        if ($type === 'transaction_updated') {
            $order = Order::find($obj['order']['merchant_order_id'] ?? null);

            if (! $order) {
                Log::warning('Paymob webhook referenced unknown order', ['obj' => $obj]);
                return;
            }

            $this->recordTransaction($order, $obj, $obj['success'] ? 'paid' : 'failed');

            if (! empty($obj['success']) && $order->payment_status !== PaymentStatus::Paid) {
                $order->markPaid();
                Log::info('Order marked paid via Paymob webhook', ['order_id' => $order->id]);
            }

            if (empty($obj['success'])) {
                $order->payment_status = PaymentStatus::Failed;
                $order->save();
            }
        }
    }

    private function recordTransaction(Order $order, array $obj, string $status): void
    {
        $order->transactions()->create([
            'gateway' => 'paymob',
            'reference_id' => (string) ($obj['id'] ?? ''),
            'status' => $status,
            'raw_response' => $obj,
        ]);
    }

    private function toCents(string|float $amount): int
    {
        return (int) round((float) $amount * 100);
    }
}