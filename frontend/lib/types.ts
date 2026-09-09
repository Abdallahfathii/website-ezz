// TypeScript interfaces mirroring the Laravel API responses exactly.
// Keep these in sync with app/Http/Resources/* in the backend.

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  products_count?: number;
}

export interface ProductImage {
  id: number;
  image_url: string;
  sort_order: number;
}

export interface ProductVariant {
  id: number;
  name: string;
  price_modifier: number;
  stock: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  sale_price: number | null;
  current_price: number;
  on_sale: boolean;
  stock: number;
  is_featured: boolean;
  category: Category;
  images: ProductImage[];
  variants: ProductVariant[];
  created_at: string;
}

export interface Paginated<T> {
  data: T[];
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    total: number;
    per_page: number;
    links: { url: string | null; label: string; active: boolean }[];
  };
}

export type PaymentMethod = 'card' | 'cash_deposit';
export type PaymentStatus =
  | 'pending'
  | 'deposit_pending'
  | 'deposit_paid'
  | 'paid'
  | 'failed';

export interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  variant_id: number | null;
  variant_name: string | null;
  quantity: number;
  price: number;
  line_total: number;
}

export interface Order {
  id: number;
  total: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  payment_status_label: string;
  deposit_amount: number | null;
  remaining_amount: number | null;
  whatsapp_number: string | null;
  shipping_address: string;
  items: OrderItem[];
  created_at: string;
}

/** Cart line — the minimal payload the API needs. */
export interface CartLine {
  productId: number;
  variantId: number | null;
  quantity: number;
  /** Client-side snapshot for display; the server always re-prices. */
  snapshot: {
    name: string;
    variantName: string | null;
    unitPrice: number;
    imageUrl: string | null;
  };
}

export interface ApiError {
  message?: string;
  errors?: Record<string, string[]>;
}
