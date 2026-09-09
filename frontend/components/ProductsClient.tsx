"use client";

import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import Pagination from "@/components/Pagination";
import { useI18n } from "@/lib/i18n";
import { Category, Paginated, Product } from "@/lib/types";

interface Props {
  result: Paginated<Product> | null;
  categories: Category[];
  page: number;
  activeCategory: string;
  sort: string;
  search: string;
  searchParams: Record<string, string | string[] | undefined>;
}

export default function ProductsClient({
  result,
  categories,
  page,
  activeCategory,
  sort,
  search,
  searchParams,
}: Props) {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="border-b border-gold-200/60 pb-8 dark:border-stone-700/60">
        <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
          {isAr ? "الكتالوج" : "Catalog"}
        </p>
        <h1 className="mt-2 font-display text-4xl dark:text-white">
          {isAr ? "المتجر" : "Our Store"}
        </h1>
      </div>

      <ProductFilters
        categories={categories}
        activeCategory={activeCategory}
        sort={sort}
        search={search}
      />

      {!result || result.data.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-stone-300 p-14 text-center dark:border-stone-600">
          <p className="font-display text-2xl text-stone-700 dark:text-stone-300">
            {isAr ? "لم يتم العثور على منتجات" : "No products found"}
          </p>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
            {isAr
              ? "جرّب بحثاً أو فئة مختلفة — وصل جديد المنتجات بانتظام."
              : "Try a different search or category — new stock lands regularly."}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {result.data.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            lastPage={result.meta.last_page}
            basePath="/products"
            searchParams={searchParams}
          />
        </>
      )}
    </section>
  );
}
