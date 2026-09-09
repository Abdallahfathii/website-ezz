"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Order } from "@/lib/types";
import { formatPrice, WHATSAPP_NUMBER } from "@/lib/cart";
import { CheckCircleIcon, ClockIcon, XCircleIcon } from "@heroicons/react/24/outline";

const POLL_INTERVAL_MS = 5000;

export default function OrderTracker({ order: initial }: { order: Order }) {
  const [order, setOrder] = useState(initial);

  // Poll the server until the payment resolves; the webhook (not the
  // frontend) is the source of truth for status changes.
  useEffect(() => {
    if (["paid", "failed"].includes(order.payment_status)) return;

    let cancelled = false;
    const id = setInterval(async () => {
      try {
        const res = await api<{ data: Order }>(`/orders/${order.id}`, { cache: "no-store" });
        if (cancelled) return;
        setOrder(res.data);
        if (["paid", "failed"].includes(res.data.payment_status)) {
          clearInterval(id);
        }
      } catch {
        // transient network error — keep polling
      }
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [order.id, order.payment_status]);

  const isCash = order.payment_method === "cash_deposit";
  const waitingForDeposit = isCash && order.payment_status === "deposit_pending";
  const paid = order.payment_status === "paid";
  const failed = order.payment_status === "failed";

  const steps = isCash
    ? [
      { label: "Order placed", active: true },
      { label: "Deposit pending", active: waitingForDeposit || order.payment_status === "deposit_paid" || paid },
      { label: "Deposit received", active: order.payment_status === "deposit_paid" || paid },
      { label: "Paid in full", active: order.payment_status === "paid" },
    ]
    : [
      { label: "Order placed", active: true },
      { label: "Payment processing", active: !failed },
      { label: "Paid", active: paid },
    ];

  function whatsappHref() {
    const text = encodeURIComponent(
      `Hi Ezz Agency! I've placed order #${order.id} (${formatPrice(order.total)}) and I'm sending the deposit of ${formatPrice(order.deposit_amount ?? 0)} now.`,
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow-lift sm:p-10 dark:bg-stone-800">
      <div className="flex items-center gap-3">
        {paid && <CheckCircleIcon className="h-8 w-8 text-green-600" />}
        {waitingForDeposit && <ClockIcon className="h-8 w-8 text-gold-600" />}
        {failed && <XCircleIcon className="h-8 w-8 text-red-600" />}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
            Order #{order.id}
          </p>
          <h1 className="mt-1 font-display text-3xl dark:text-white">{order.payment_status_label}</h1>
        </div>
      </div>

      {/* Progress steps */}
      <ol className="mt-8 flex items-center gap-2">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-1 flex-col items-center gap-2 last:flex-none">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                s.active ? "bg-gold-600 text-white" : "bg-stone-200 text-stone-500 dark:bg-stone-700 dark:text-stone-400"
              }`}
            >
              {i + 1}
            </span>
            <span className={`text-center text-[11px] font-medium ${s.active ? "text-stone-800 dark:text-stone-200" : "text-stone-400 dark:text-stone-500"}`}>
              {s.label}
            </span>
          </li>
        ))}
      </ol>

      {/* Cash deposit instructions */}
      {waitingForDeposit && (
        <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50 p-6 dark:border-gold-800 dark:bg-gold-900/20">
          <h2 className="font-display text-xl dark:text-white">Send your 50% deposit</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
            Transfer <strong>{formatPrice(order.deposit_amount ?? 0)}</strong> to{" "}
            <strong>Vodafone Cash {WHATSAPP_NUMBER}</strong> or via{" "}
            <strong>InstaPay ({WHATSAPP_NUMBER}@instapay)</strong>, then confirm on WhatsApp
            with your receipt. Your balance of{" "}
            <strong>{formatPrice(order.remaining_amount ?? 0)}</strong> is due on delivery.
          </p>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-green-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-green-500"
          >
            Confirm on WhatsApp
          </a>
        </div>
      )}

      {failed && (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm leading-relaxed text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
          The payment didn&apos;t go through. If you used a card, try again in a few minutes or
          contact us on WhatsApp — we&apos;ll help you complete the order.
        </div>
      )}

      {paid && (
        <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6 text-sm leading-relaxed text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400">
          Payment confirmed. Your order is being prepared and you&apos;ll be contacted on
          WhatsApp when it ships.
        </div>
      )}

      {/* Order details */}
      <div className="mt-8">
        <h2 className="font-display text-xl dark:text-white">Items</h2>
        <ul className="mt-4 divide-y divide-stone-100 text-sm dark:divide-stone-700">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 py-3">
              <span className="text-stone-700 dark:text-stone-300">
                {item.quantity} × {item.product_name}
                {item.variant_name && <span className="text-stone-400"> ({item.variant_name})</span>}
              </span>
              <span className="font-medium dark:text-white">{formatPrice(item.line_total)}</span>
            </li>
          ))}
          <li className="flex justify-between gap-4 py-3 font-semibold text-stone-900 dark:text-white">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </li>
          {order.deposit_amount != null && (
            <li className="flex justify-between gap-4 py-3 text-stone-600 dark:text-stone-400">
              <span>Deposit paid now</span>
              <span>{formatPrice(order.deposit_amount)}</span>
            </li>
          )}
          {order.remaining_amount != null && (
            <li className="flex justify-between gap-4 py-3 text-stone-600 dark:text-stone-400">
              <span>Balance on delivery</span>
              <span>{formatPrice(order.remaining_amount)}</span>
            </li>
          )}
        </ul>
      </div>

      <div className="mt-8 border-t border-stone-100 pt-5 text-sm text-stone-500 dark:border-stone-700 dark:text-stone-400">
        <p>
          Shipping to: <span className="text-stone-700 dark:text-stone-300">{order.shipping_address}</span>
        </p>
        <p className="mt-1">
          WhatsApp: <span className="text-stone-700 dark:text-stone-300">{order.whatsapp_number}</span>
        </p>
      </div>
    </div>
  );
}