"use client";

import { useState, useEffect } from "react";
import { Product } from "@/lib/types";
import { formatPrice, useCart } from "@/lib/cart";
import { CheckIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";

/**
 * Purchase panel for the product detail page: variant selector,
 * quantity input and add-to-cart. Only ids + quantity are stored in
 * the cart — prices are snapshots for display and are re-priced by
 * the server at checkout.
 */
export default function ProductPurchase({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [variantId, setVariantId] = useState<number | null>(product.variants[0]?.id ?? null);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1800);
    return () => clearTimeout(t);
  }, [justAdded]);

  const variant = product.variants.find((v) => v.id === variantId) ?? null;
  const unitPrice =
    variant != null ? product.current_price + variant.price_modifier : product.current_price;
  const available = variant != null ? variant.stock : product.stock;
  const soldOut = available <= 0;

  function handleAdd() {
    if (soldOut) return;
    add({
      productId: product.id,
      variantId: variant?.id ?? null,
      quantity,
      snapshot: {
        name: product.name,
        variantName: variant?.name ?? null,
        unitPrice,
        imageUrl: product.images[0]?.image_url ?? null,
      },
    });
    setJustAdded(true);
  }

  return (
    <div className="space-y-6">
      {product.variants.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">
            Option
            {variant != null && (
              <span className="ml-2 text-gold-600">{variant.name}</span>
            )}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setVariantId(v.id)}
                disabled={v.stock <= 0}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  v.id === variantId
                    ? "border-gold-600 bg-gold-600 text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-gold-500 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-gold-500"
                }`}
              >
                {v.name}
                {v.price_modifier > 0 && (
                  <span className="ml-1 text-xs opacity-75">+{formatPrice(v.price_modifier)}</span>
                )}
                {v.price_modifier < 0 && (
                  <span className="ml-1 text-xs opacity-75">{formatPrice(v.price_modifier)}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-sm font-semibold text-stone-700 dark:text-stone-300">Quantity</p>
        <div className="mt-2 inline-flex items-center rounded-full border border-stone-300 bg-white dark:border-stone-600 dark:bg-stone-800">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 py-2 text-stone-600 hover:text-gold-700 dark:text-stone-400 dark:hover:text-gold-400"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <input
            type="number"
            min={1}
            max={available || 1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Math.min(available || 1, Number(e.target.value) || 1)))}
            className="w-14 border-x border-stone-200 bg-transparent py-2 text-center text-sm font-semibold focus:outline-none dark:border-stone-600 dark:text-white"
            aria-label="Quantity"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(available || q, q + 1))}
            className="px-4 py-2 text-stone-600 hover:text-gold-700 dark:text-stone-400 dark:hover:text-gold-400"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <p className="mt-1.5 text-xs text-stone-500 dark:text-stone-400">
          {soldOut ? "Currently sold out." : `${available} in stock`}
        </p>
      </div>

      <button
        onClick={handleAdd}
        disabled={soldOut}
        className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
          justAdded
            ? "bg-green-600 text-white"
            : "bg-gold-600 text-white hover:bg-gold-500"
        }`}
      >
        {justAdded ? (
          <>
            <CheckIcon className="h-5 w-5" /> Added to cart
          </>
        ) : (
          <>
            <ShoppingBagIcon className="h-5 w-5" /> Add to cart — {formatPrice(unitPrice)}
          </>
        )}
      </button>

      {justAdded && (
        <p className="text-center text-sm text-green-700 dark:text-green-400">
          <a href="/cart" className="underline underline-offset-2">
            View cart
          </a>
        </p>
      )}
    </div>
  );
}