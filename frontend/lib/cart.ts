import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartLine } from './types';

export const FREE_SHIPPING_THRESHOLD = Number(
  process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD ?? 2000,
);
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '201000000000';
export const CURRENCY = process.env.NEXT_PUBLIC_CURRENCY ?? 'EGP';

export function formatPrice(value: number): string {
  return `${Number(value.toFixed(2)).toLocaleString('en-EG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${CURRENCY}`;
}

/** Nice display form of the international WhatsApp number, e.g. +20 100 000 0000 */
export function formatPhone(phone = WHATSAPP_NUMBER): string {
  return `+${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8, 12)}`;
}

interface CartState {
  lines: CartLine[];
  add: (line: Omit<CartLine, 'quantity'> & { quantity?: number }) => void;
  setQuantity: (productId: number, variantId: number | null, qty: number) => void;
  remove: (productId: number, variantId: number | null) => void;
  clear: () => void;
}

const keyOf = (l: Pick<CartLine, 'productId' | 'variantId'>) =>
  `${l.productId}:${l.variantId ?? 'base'}`;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],

      add: (line) =>
        set((state) => {
          const existing = state.lines.find(
            (l) => keyOf(l) === keyOf(line),
          );
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                keyOf(l) === keyOf(line)
                  ? { ...l, quantity: l.quantity + (line.quantity ?? 1) }
                  : l,
              ),
            };
          }
          return {
            lines: [
              ...state.lines,
              { ...line, quantity: line.quantity ?? 1 },
            ],
          };
        }),

      setQuantity: (productId, variantId, qty) =>
        set((state) => ({
          lines: state.lines
            .map((l) =>
              keyOf(l) === keyOf({ productId, variantId })
                ? { ...l, quantity: Math.max(0, qty) }
                : l,
            )
            .filter((l) => l.quantity > 0),
        })),

      remove: (productId, variantId) =>
        set((state) => ({
          lines: state.lines.filter(
            (l) => keyOf(l) !== keyOf({ productId, variantId }),
          ),
        })),

      clear: () => set({ lines: [] }),
    }),
    { name: 'ezz-agency-cart' },
  ),
);

export const cartSubtotal = (lines: CartLine[]) =>
  lines.reduce((sum, l) => sum + l.snapshot.unitPrice * l.quantity, 0);

export const cartCount = (lines: CartLine[]) =>
  lines.reduce((n, l) => n + l.quantity, 0);
