"use client";

import Image from "next/image";
import Link from "next/link";
import {
  cartSubtotal,
  FREE_SHIPPING_THRESHOLD,
  formatPrice,
  useCart,
} from "@/lib/cart";
import { TrashIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { lines, setQuantity, remove, clear } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <EmptyShell />;
  }

  const subtotal = cartSubtotal(lines);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || lines.length === 0 ? 0 : 60;

  if (lines.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">Your cart</p>
        <h1 className="mt-2 font-display text-4xl dark:text-white">Your cart is empty</h1>
        <p className="mt-4 text-stone-600 dark:text-stone-400">
          Commemorate something worth keeping — browse the collection.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-gold-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gold-500"
        >
          Start shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">Your cart</p>
          <h1 className="mt-2 font-display text-4xl dark:text-white">Shopping bag</h1>
        </div>
        <button
          onClick={() => clear()}
          className="text-sm text-stone-500 underline-offset-2 hover:text-red-600 hover:underline dark:text-stone-400 dark:hover:text-red-400"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Lines */}
        <ul className="space-y-4">
          {lines.map((line) => (
            <li
              key={`${line.productId}:${line.variantId ?? "base"}`}
              className="flex gap-4 rounded-2xl bg-white p-4 shadow-card dark:bg-stone-800 dark:shadow-none"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep dark:bg-stone-700">
                {line.snapshot.imageUrl && (
                  <Image src={line.snapshot.imageUrl} alt={line.snapshot.name} fill sizes="96px" className="object-cover" />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/products/${line.productId}`}
                      className="font-medium text-stone-900 hover:text-gold-700 dark:text-white dark:hover:text-gold-400"
                    >
                      {line.snapshot.name}
                    </Link>
                    {line.snapshot.variantName && (
                      <p className="mt-0.5 text-sm text-stone-500 dark:text-stone-400">{line.snapshot.variantName}</p>
                    )}
                  </div>
                  <button
                    onClick={() => remove(line.productId, line.variantId)}
                    aria-label={`Remove ${line.snapshot.name}`}
                    className="rounded-full p-2 text-stone-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-stone-200 dark:border-stone-600">
                    <button
                      onClick={() => setQuantity(line.productId, line.variantId, line.quantity - 1)}
                      className="px-3 py-1.5 text-stone-600 hover:text-gold-700 dark:text-stone-400 dark:hover:text-gold-400"
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold dark:text-white">{line.quantity}</span>
                    <button
                      onClick={() => setQuantity(line.productId, line.variantId, line.quantity + 1)}
                      className="px-3 py-1.5 text-stone-600 hover:text-gold-700 dark:text-stone-400 dark:hover:text-gold-400"
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-semibold text-stone-900 dark:text-white">
                    {formatPrice(line.snapshot.unitPrice * line.quantity)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit rounded-2xl bg-white p-6 shadow-card lg:sticky lg:top-24 dark:bg-stone-800 dark:shadow-none">
          <h2 className="font-display text-xl dark:text-white">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-stone-600 dark:text-stone-400">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-stone-600 dark:text-stone-400">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? <span className="font-medium text-green-700 dark:text-green-400">Free</span> : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-900 dark:border-stone-600 dark:text-white">
              <dt>Estimated total</dt>
              <dd>{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>

          <p className="mt-4 rounded-xl bg-cream-deep px-4 py-3 text-xs leading-relaxed text-stone-600 dark:bg-stone-700 dark:text-stone-300">
            Prices are re-verified against our catalog right before you pay —
            if anything changed you&apos;ll see the final amount on the next step.
          </p>

          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-gold-600 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gold-500"
          >
            Proceed to checkout
          </Link>
          <Link
            href="/products"
            className="mt-3 block text-center text-sm text-stone-500 underline-offset-2 hover:text-gold-700 hover:underline dark:text-stone-400 dark:hover:text-gold-400"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}

function EmptyShell() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">Your cart</p>
      <h1 className="mt-2 font-display text-4xl dark:text-white">Your cart is empty</h1>
    </section>
  );
}