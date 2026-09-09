"use client";

import { Category } from "@/lib/types";

const SORTS = {
  newest: "Newest",
  price_asc: "Price: low to high",
  price_desc: "Price: high to low",
};

interface Props {
  categories: Category[];
  activeCategory: string;
  sort: string;
  search: string;
}

/**
 * Client filter bar for the catalog page. Navigates on change (full
 * reload) so the server component re-renders filtered results.
 */
export default function ProductFilters({ categories, activeCategory, sort, search }: Props) {
  function navigate(key: string, value: string) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.location.href = url.toString();
  }

  return (
    <div className="mt-8 flex flex-wrap items-end gap-4">
      <div>
        <label htmlFor="category" className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
          Category
        </label>
        <select
          id="category"
          defaultValue={activeCategory}
          onChange={(e) => navigate("category", e.target.value)}
          className="mt-1 block rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none dark:border-stone-600 dark:bg-stone-800 dark:text-white dark:focus:border-gold-400"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="sort" className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
          Sort
        </label>
        <select
          id="sort"
          defaultValue={sort}
          onChange={(e) => navigate("sort", e.target.value)}
          className="mt-1 block rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none dark:border-stone-600 dark:bg-stone-800 dark:text-white dark:focus:border-gold-400"
        >
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="min-w-56 flex-1">
        <label htmlFor="search" className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
          Search
        </label>
        <form className="mt-1 flex gap-2" method="GET" action="/products">
          <input
            id="search"
            name="search"
            type="search"
            defaultValue={search}
            className="block w-full rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none dark:border-stone-600 dark:bg-stone-800 dark:text-white dark:focus:border-gold-400"
          />
          <button
            type="submit"
            className="rounded-full bg-gold-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gold-500"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}