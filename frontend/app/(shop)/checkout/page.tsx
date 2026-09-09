"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cartSubtotal, formatPhone, formatPrice, FREE_SHIPPING_THRESHOLD, useCart, WHATSAPP_NUMBER } from "@/lib/cart";
import { api } from "@/lib/api";
import { Order, PaymentMethod } from "@/lib/types";
import {
  CreditCardIcon,
  BanknotesIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, clear } = useCart();

  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<Order | null>(null);

  const subtotal = cartSubtotal(lines);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || lines.length === 0 ? 0 : 60;
  const total = subtotal + shipping;

  async function placeOrder() {
    setSubmitting(true);
    setError("");

    try {
      const res = await api<{ message: string; order: Order }>("/orders", {
        method: "POST",
        body: JSON.stringify({
          payment_method: paymentMethod,
          whatsapp_number: whatsapp,
          shipping_address: address,
          items: lines.map((l) => ({
            product_id: l.productId,
            variant_id: l.variantId,
            quantity: l.quantity,
          })),
        }),
      });

      clear();
      setOrder(res.order);

      if (paymentMethod === "card") {
        try {
          const session = await api<{ iframe_url: string; order_id: number }>(
            "/payment/paymob/initiate",
            {
              method: "POST",
              body: JSON.stringify({ order_id: res.order.id }),
            },
          );
          window.location.href = session.iframe_url;
        } catch {
          // Payment init failed but the order exists — let the customer
          // retry from the order page instead of losing the cart.
          router.push(`/orders/${res.order.id}`);
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not place the order. Please try again.");
      setSubmitting(false);
    }
  }

  function whatsappHref(order: Order) {
    const itemSummary = order.items
      .map((i) => `${i.quantity} × ${i.product_name}${i.variant_name ? ` (${i.variant_name})` : ""}`)
      .join(", ");
    const text = encodeURIComponent(
      `Hi Ezz Agency! I've placed order #${order.id} ` +
        `(total ${formatPrice(order.total)}) and I'm sending the deposit of ${formatPrice(order.deposit_amount ?? 0)} now.\n\n` +
        `Items: ${itemSummary}\n` +
        `Payment: Vodafone Cash / InstaPay\n` +
        `Order ID: #${order.id}`,
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }

  // ---------- Success / deposit instructions ----------
  if (order && paymentMethod === "cash_deposit") {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-white p-8 shadow-lift sm:p-10 dark:bg-stone-800">
          <div className="flex items-center gap-3 text-green-700 dark:text-green-400">
            <CheckCircleIcon className="h-8 w-8" />
            <h1 className="font-display text-3xl">Order placed, deposit pending</h1>
          </div>

          <p className="mt-4 text-stone-600 dark:text-stone-400">
            Order <strong>#{order.id}</strong> is reserved. To confirm it, send your{" "}
            <strong>{formatPrice(order.deposit_amount ?? 0)}</strong> deposit
            (50% of {formatPrice(order.total)}) via Vodafone Cash or InstaPay.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-cream-deep p-5 dark:bg-stone-700">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-700 dark:text-gold-400">Vodafone Cash</h2>
              <p className="mt-2 text-2xl font-bold text-stone-900 dark:text-white">{formatPhone()}</p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">Name: Ezz Agency Store</p>
            </div>
            <div className="rounded-2xl bg-cream-deep p-5 dark:bg-stone-700">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-700 dark:text-gold-400">InstaPay</h2>
              <p className="mt-2 break-all text-sm font-bold text-stone-900 dark:text-white">{WHATSAPP_NUMBER}@instapay</p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">Name: Ezz Agency Store</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-gold-200 bg-gold-50 p-5 text-sm text-stone-700 dark:border-gold-800 dark:bg-gold-900/20 dark:text-stone-300">
            <p><strong>1.</strong> Transfer the deposit, keeping the receipt.</p>
            <p className="mt-1.5"><strong>2.</strong> Tap the button below — it opens WhatsApp with your order details pre-filled.</p>
            <p className="mt-1.5"><strong>3.</strong> Send the message with your transfer receipt. We confirm within minutes, and your items ship once the deposit is received.</p>
          </div>

          <a
            href={whatsappHref(order)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-full bg-green-600 py-4 text-center text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-green-500"
          >
            Confirm deposit on WhatsApp
          </a>
          <a
            href={`/orders/${order.id}`}
            className="mt-3 block text-center text-sm text-stone-500 underline-offset-2 hover:text-gold-700 hover:underline dark:text-stone-400 dark:hover:text-gold-400"
          >
            Track this order
          </a>
        </div>
      </section>
    );
  }

  if (order) {
    return null; // card flow redirects via window.location
  }

  // ---------- Checkout form ----------
  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl dark:text-white">Nothing to check out</h1>
        <p className="mt-3 text-stone-600 dark:text-stone-400">Your cart is empty — add a few medals first.</p>
        <a href="/products" className="mt-8 inline-block rounded-full bg-gold-600 px-8 py-3.5 text-sm font-semibold text-white">
          Back to shop
        </a>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">Final step</p>
      <h1 className="mt-2 font-display text-4xl dark:text-white">Checkout</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          {/* Contact & shipping */}
          <div className="rounded-2xl bg-white p-6 shadow-card dark:bg-stone-800 dark:shadow-none">
            <h2 className="font-display text-xl dark:text-white">Contact & delivery</h2>
            <div className="mt-5 grid gap-5">
              <div>
                <label htmlFor="whatsapp" className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  WhatsApp number
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+20 10 1234 5678"
                  className="mt-1.5 w-full rounded-full border border-stone-300 px-4 py-3 text-sm focus:border-gold-500 focus:outline-none dark:border-stone-600 dark:bg-stone-700 dark:text-white dark:focus:border-gold-400"
                />
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  Used for order confirmations and, for deposits, to verify your transfer.
                </p>
              </div>
              <div>
                <label htmlFor="address" className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  Shipping address
                </label>
                <textarea
                  id="address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, building, apartment, city — plus any delivery notes"
                  className="mt-1.5 w-full rounded-2xl border border-stone-300 px-4 py-3 text-sm focus:border-gold-500 focus:outline-none dark:border-stone-600 dark:bg-stone-700 dark:text-white dark:focus:border-gold-400"
                />
              </div>
            </div>
          </div>

          {/* Payment method */}
          <div className="rounded-2xl bg-white p-6 shadow-card dark:bg-stone-800 dark:shadow-none">
            <h2 className="font-display text-xl dark:text-white">Payment method</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                aria-pressed={paymentMethod === "card"}
                className={`rounded-2xl border-2 p-5 text-left transition ${
                  paymentMethod === "card"
                    ? "border-gold-600 bg-gold-50 dark:bg-gold-900/20"
                    : "border-stone-200 hover:border-gold-300 dark:border-stone-600 dark:hover:border-gold-500"
                }`}
              >
                <CreditCardIcon className="h-7 w-7 text-gold-700 dark:text-gold-400" />
                <p className="mt-3 font-semibold dark:text-white">Credit / debit card</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                  Secure checkout via Paymob. Pay the full {formatPrice(total)} now.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("cash_deposit")}
                aria-pressed={paymentMethod === "cash_deposit"}
                className={`rounded-2xl border-2 p-5 text-left transition ${
                  paymentMethod === "cash_deposit"
                    ? "border-gold-600 bg-gold-50 dark:bg-gold-900/20"
                    : "border-stone-200 hover:border-gold-300 dark:border-stone-600 dark:hover:border-gold-500"
                }`}
              >
                <BanknotesIcon className="h-7 w-7 text-gold-700 dark:text-gold-400" />
                <p className="mt-3 font-semibold dark:text-white">Cash deposit (50%)</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                  Send {formatPrice(total * 0.5)} via Vodafone Cash / InstaPay and confirm on WhatsApp. Balance due on delivery.
                </p>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl bg-white p-6 shadow-card lg:sticky lg:top-24 dark:bg-stone-800 dark:shadow-none">
          <h2 className="font-display text-xl dark:text-white">Summary</h2>
          <dl className="mt-5 space-y-3 text-sm text-stone-600 dark:text-stone-400">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? <span className="font-medium text-green-700 dark:text-green-400">Free</span> : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-900 dark:border-stone-600 dark:text-white">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
            {paymentMethod === "cash_deposit" && (
              <div className="rounded-xl bg-cream-deep px-4 py-3 text-xs leading-relaxed dark:bg-stone-700">
                You&apos;ll pay <strong>{formatPrice(total * 0.5)}</strong> now (deposit) and{" "}
                <strong>{formatPrice(total * 0.5)}</strong> on delivery.
              </div>
            )}
          </dl>

          <button
            onClick={placeOrder}
            disabled={submitting || !whatsapp.trim() || !address.trim()}
            className="mt-6 w-full rounded-full bg-gold-600 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gold-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "Placing order…" : "Place order"}
          </button>
        </aside>
      </div>
    </section>
  );
}