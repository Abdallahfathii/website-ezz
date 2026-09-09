import Link from "next/link";

interface Props {
  currentPage: number;
  lastPage: number;
  basePath: string;
  searchParams: Record<string, string | string[] | undefined>;
}

/** Server-rendered pagination using a copy of the current query string. */
export default function Pagination({ currentPage, lastPage, basePath, searchParams }: Props) {
  if (lastPage <= 1) return null;

  const pages = Array.from({ length: lastPage }, (_, i) => i + 1);

  function href(page: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (Array.isArray(value)) continue;
      if (value === undefined) continue;
      if (key === "page") continue;
      params.set(key, value);
    }
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return `${basePath}${qs ? `?${qs}` : ""}`;
  }

  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
      {currentPage > 1 && (
        <Link
          href={href(currentPage - 1)}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 transition hover:border-gold-500 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-gold-500"
        >
          ← Previous
        </Link>
      )}
      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === currentPage ? "page" : undefined}
          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm transition ${
            p === currentPage
              ? "bg-gold-600 font-semibold text-white"
              : "border border-stone-300 bg-white text-stone-700 hover:border-gold-500 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-gold-500"
          }`}
        >
          {p}
        </Link>
      ))}
      {currentPage < lastPage && (
        <Link
          href={href(currentPage + 1)}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 transition hover:border-gold-500 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-gold-500"
        >
          Next →
        </Link>
      )}
    </nav>
  );
}