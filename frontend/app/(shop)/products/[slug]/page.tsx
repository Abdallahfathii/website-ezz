import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import ProductPurchase from "@/components/ProductPurchase";
import { api } from "@/lib/api";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/cart";
import {
  ShieldCheckIcon,
  TruckIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

export const revalidate = 60;

const REVALIDATE = { next: { revalidate: 60 } };

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  let product: Product;
  try {
    const res = await api<{ data: Product }>(`/products/${params.slug}`, REVALIDATE);
    product = res.data;
  } catch {
    notFound();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500 dark:text-stone-400">
        <Link href="/products" className="hover:text-gold-700 dark:hover:text-gold-400">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/products?category=${product.category?.slug}`} className="hover:text-gold-700 dark:hover:text-gold-400">
          {product.category?.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-800 dark:text-stone-200">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
            {product.category?.name}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight dark:text-white">{product.name}</h1>

          <div className="mt-5 flex items-baseline gap-3">
            {product.on_sale && (
              <span className="text-lg text-stone-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
            <span
              className={`text-3xl font-semibold ${product.on_sale ? "text-red-600" : "text-stone-900 dark:text-white"}`}
            >
              {formatPrice(product.current_price)}
            </span>
            {product.on_sale && (
              <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase text-red-700 dark:bg-red-900/30 dark:text-red-400">
                Sale
              </span>
            )}
          </div>

          {product.description && (
            <p className="mt-6 leading-relaxed text-stone-600 dark:text-stone-400">{product.description}</p>
          )}

          <div className="mt-8">
            <ProductPurchase product={product} />
          </div>

          <div className="mt-10 grid gap-4 border-t border-stone-200 pt-8 sm:grid-cols-3 dark:border-stone-700">
            {[
              { icon: ShieldCheckIcon, text: "Quality-certified finish" },
              { icon: TruckIcon, text: "Tracked delivery nationwide" },
              { icon: ChatBubbleLeftRightIcon, text: "WhatsApp support 7 days" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-stone-600 dark:text-stone-400">
                <Icon className="h-6 w-6 shrink-0 text-gold-600" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}