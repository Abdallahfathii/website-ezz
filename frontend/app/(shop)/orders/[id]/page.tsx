import { notFound } from "next/navigation";
import OrderTracker from "@/components/OrderTracker";
import { api } from "@/lib/api";
import { Order } from "@/lib/types";

export const revalidate = 0;

export default async function OrderPage({ params }: { params: { id: string } }) {
  let order: Order;
  try {
    const res = await api<{ data: Order }>(`/orders/${params.id}`, { cache: "no-store" });
    order = res.data;
  } catch {
    notFound();
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <OrderTracker order={order} />
    </section>
  );
}