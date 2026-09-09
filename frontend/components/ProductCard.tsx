import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/cart";

/**
 * Product card. The second image fades in over the first on hover
 * (pure CSS — no JS). Shows a "Sale" badge + strikethrough original
 * price when sale_price is set.
 */
export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [first, second] = product.images;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift dark:bg-stone-800 dark:shadow-none dark:hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-cream-deep dark:bg-stone-700">
        {first && (
          <Image
            src={first.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            priority={priority}
            className={`object-cover transition-opacity duration-300 ${second ? "group-hover:opacity-0" : ""}`}
          />
        )}
        {second && (
          <Image
            src={second.image_url}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="absolute inset-0 object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {product.on_sale && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            Sale
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-stone-800/85 px-3 py-1 text-xs font-semibold text-white dark:bg-stone-900/85">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1 p-4">
        <p className="text-xs font-medium uppercase tracking-widest text-gold-600">
          {product.category?.name}
        </p>
        <h3 className="font-display text-lg leading-snug text-stone-900 group-hover:text-gold-700 dark:text-white dark:group-hover:text-gold-400">
          {product.name}
        </h3>
        <div className="mt-1 flex items-baseline gap-2">
          {product.on_sale && (
            <span className="text-sm text-stone-400 line-through">{formatPrice(product.price)}</span>
          )}
          <span className={`text-lg font-semibold ${product.on_sale ? "text-red-600" : "text-stone-900 dark:text-white"}`}>
            {formatPrice(product.current_price)}
          </span>
        </div>
      </div>
    </Link>
  );
}