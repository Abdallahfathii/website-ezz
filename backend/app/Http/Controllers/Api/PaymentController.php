<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\InitiatePaymentRequest;
use App\Models\Order;
use App\Services\PaymobService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use RuntimeException;

class PaymentController extends Controller
{
    public function __construct(private readonly PaymobService $paymob)
    {
    }

    /**
     * Create a Paymob payment session for a card order and return the
     * hosted-checkout iframe URL.
     */
    public function paymobInitiate(InitiatePaymentRequest $request): JsonResponse
    {
        $order = Order::with('items.product', 'items.variant')->findOrFail($request->input('order_id'));

        if ((string) $order->payment_method->value !== 'card') {
            return response()->json(['message' => 'This order is not payable by card.'], 422);
        }

        try {
            $session = $this->paymob->initiate($order);
        } catch (RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 502);
        }

        return response()->json([
            'iframe_url' => $session['iframe_url'],
            'order_id' => $order->id,
        ]);
    }

    /**
     * Paymob webhook. The HMAC signature MUST verify before we trust
     * anything in this payload. Orders are only marked paid here.
     */
    public function paymobWebhook(Request $request): JsonResponse
    {
        $rawBody = $request->getContent();

        if (! $this->paymob->verifySignature($rawBody)) {
            Log::warning('Paymob webhook rejected: invalid HMAC', ['ip' => $request->ip()]);
            return response()->json(['message' => 'Invalid signature.'], 403);
        }

        $payload = json_decode($request->input('obj', '{}'), true) ?? [];

        $this->paymob->handleWebhook([
            'type' => $request->input('type'),
            'obj' => $payload,
        ]);

        return response()->json(['success' => true]);
    }
}