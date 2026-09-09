import ProductsClient from "@/components/ProductsClient";
import { api } from "@/lib/api";
import { Category, Paginated, Product } from "@/lib/types";

export const revalidate = 60;

const REVALIDATE = { next: { revalidate: 60 } };

interface Props {
  searchParams: Record<string, string | string[] | undefined>;
}

async function getProducts(params: URLSearchParams) {
  try {
    return await api<Paginated<Product>>(`/products?${params.toString()}`, REVALIDATE);
  } catch {
    return null;
  }
}

async function getCategories() {
  try {
    const res = await api<{ data: Category[] }>("/categories", REVALIDATE);
    return res.data;
  } catch {
    return [];
  }
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (typeof value !== "string") continue;
    if (["page", "category", "sort", "search", "featured"].includes(key)) {
      params.set(key, value);
    }
  }
  if (!params.has("per_page")) params.set("per_page", "12");

  const [result, categories] = await Promise.all([getProducts(params), getCategories()]);

  const page = Number(params.get("page") ?? 1);
  const activeCategory = params.get("category") ?? "";
  const sort = params.get("sort") ?? "newest";
  const search = params.get("search") ?? "";

  return (
    <ProductsClient
      result={result}
      categories={categories}
      page={page}
      activeCategory={activeCategory}
      sort={sort}
      search={search}
      searchParams={searchParams}
    />
  );
}
