import { createContext, useContext } from "react";
import type { CartSummary } from "@/lib/types";

export type AddInput = {
  slug: string;
  size: string | null;
  color: string | null;
  quantity?: number;
};

export type CartContextValue = {
  cart: CartSummary;
  open: boolean;
  pending: boolean;
  openCart: () => void;
  closeCart: () => void;
  refresh: () => Promise<void>;
  add: (input: AddInput) => Promise<boolean>;
  update: (id: string, quantity: number) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
