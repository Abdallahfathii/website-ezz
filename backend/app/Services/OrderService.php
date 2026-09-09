<?php

namespace App\Services;

use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Support\Facades\DB;
use RuntimeException;

/**
 * All order-related business logic.
 *
 * Prices and totals are ALWAYS recomputed server-side against the
 * database — the frontend only submits product ids, variant ids and
 * quantities. Never trust client-sent money values.
 */
class OrderService
{
    /**
     * Create an order with its items inside a DB transaction.
     *
     * @param  array  $items  [['product_id' => int, 'variant_id' => int|null, 'quantity' => int], ...]
     */
    public function create(array $data, array $items): Order
    {
        return DB::transaction(function () use ($data, $items) {
            $resolved = [];
            $total = 0;

            foreach ($items as $item) {
                /** @var Product $product */
                $product = Product::query()
                    ->active()
                    ->lockForUpdate()
                    ->findOrFail($item['product_id']);

                $quantity = (int) $item['quantity'];
                $variant = null;

                if (! empty($item['variant_id'])) {
                    /** @var ProductVariant $variant */
                    $variant = $product->variants()->lockForUpdate()->findOrFail($item['variant_id']);
                    if ($quantity > $variant->stock) {
                        throw new RuntimeException("Insufficient stock for variant '{$variant->name}' of {$product->name}.");
                    }
                    $unitPrice = $variant->unitPrice($product);

                    $variant->decrement('stock', $quantity);
                } else {
                    if ($quantity > $product->stock) {
                        throw new RuntimeException("Insufficient stock for {$product->name}.");
                    }
                    $unitPrice = $product->currentPrice();
                    $product->decrement('stock', $quantity);
                }

                $total += $unitPrice * $quantity;

                $resolved[] = [
                    'product_id' => $product->id,
                    'variant_id' => $variant?->id,
                    'quantity' => $quantity,
                    'price' => $unitPrice,
                ];
            }

            $paymentMethod = PaymentMethod::from($data['payment_method']);
            $depositAmount = $paymentMethod === PaymentMethod::CashDeposit
                ? round($total * 0.5, 2)
                : null;

            $order = Order::create([
                'total' => round($total, 2),
                'payment_method' => $paymentMethod,
                'payment_status' => $paymentMethod === PaymentMethod::CashDeposit
                    ? PaymentStatus::DepositPending
                    : PaymentStatus::Pending,
                'deposit_amount' => $depositAmount,
                'remaining_amount' => $depositAmount !== null ? round($total - $depositAmount, 2) : null,
                'whatsapp_number' => $data['whatsapp_number'] ?? null,
                'shipping_address' => $data['shipping_address'],
            ]);

            $order->items()->createMany($resolved);

            return $order->load('items.product', 'items.variant');
        });
    }

    /**
     * Admin action: mark a cash-deposit order as "deposit received".
     * The order is considered fully paid only if the remaining balance
     * is zero (deposit = 100% of total) — otherwise it stays deposit_paid.
     */
    public function confirmDeposit(Order $order): Order
    {
        if ($order->payment_status !== PaymentStatus::DepositPending) {
            throw new RuntimeException('Deposit can only be confirmed for orders awaiting a deposit.');
        }

        $order->payment_status = $order->remaining_amount <= 0
            ? PaymentStatus::Paid
            : PaymentStatus::DepositPaid;
        $order->save();

        return $order;
    }
}