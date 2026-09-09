import { api } from "@/lib/api";
import { Category, Paginated, Product } from "@/lib/types";
import HomeClient from "@/components/HomeClient";

export const revalidate = 60;

const REVALIDATE = { next: { revalidate: 60 } };

async function getFeatured(): Promise<Product[]> {
  try {
    const res = await api<Paginated<Product>>("/products?featured=1&per_page=8", REVALIDATE);
    return res.data;
  } catch {
    return [];
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    const res = await api<{ data: Category[] }>("/categories", REVALIDATE);
    return res.data;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [featured, categories] = await Promise.all([getFeatured(), getCategories()]);

  return <HomeClient featured={featured} categories={categories} />;
}
