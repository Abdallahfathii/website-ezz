"use client";

import Link from "next/link";
import { cartSubtotal, FREE_SHIPPING_THRESHOLD, formatPrice, useCart } from "@/lib/cart";
import { TruckIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

/**
 * Announcement bar. With items in the cart it becomes a live
 * "free shipping progress" meter.
 */
export default function AnnouncementBar() {
  const lines = useCart((s) => s.lines);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="bg-stone-900 py-2 text-center text-xs font-medium tracking-wide text-stone-300 dark:bg-black">
        Free shipping on all orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}
      </div>
    );
  }

  const subtotal = cartSubtotal(lines);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  if (lines.length === 0) {
    return (
      <div className="bg-stone-900 py-2 text-center text-xs font-medium tracking-wide text-stone-300 dark:bg-black">
        Free shipping on all orders over{" "}
        <span className="text-gold-400">{formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
      </div>
    );
  }

  if (remaining <= 0) {
    return (
      <div className="flex items-center justify-center gap-2 bg-gold-600 py-2 text-center text-xs font-semibold text-white">
        <TruckIcon className="h-4 w-4" />
        Congratulations — you&apos;ve unlocked free shipping!
      </div>
    );
  }

  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <Link
      href="/cart"
      className="block bg-stone-900 px-4 py-2 text-center text-xs font-medium text-stone-300 dark:bg-black"
    >
      <span>
        You&apos;re{" "}
        <span className="font-semibold text-gold-400">{formatPrice(remaining)}</span> away from
        free shipping
      </span>
      <span className="mt-1.5 block h-1.5 w-full max-w-md overflow-hidden rounded-full bg-white/10 mx-auto">
        <span
          className={`block h-full rounded-full transition-all duration-500 ${pct >= 80 ? "bg-gold-400" : "bg-gold-600"}`}
          style={{ width: `${pct}%` }}
        />
      </span>
    </Link>
  );
}