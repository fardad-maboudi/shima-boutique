import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CartContext, type AddInput, type CartContextValue } from "@/lib/cart-store";
import { shippingFor } from "@/lib/format";
import { getProduct } from "@/lib/store";
import type { CartLine, CartSummary } from "@/lib/types";

const CART_STORAGE_KEY = "shima_cart_v1";

type StoredCartItem = {
  id: string;
  slug: string;
  size: string | null;
  color: string | null;
  quantity: number;
};

function readStoredCart(): StoredCartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredCart(items: StoredCartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

function buildCartSummary(items: StoredCartItem[]): CartSummary {
  const lines: CartLine[] = [];
  for (const item of items) {
    const product = getProduct(item.slug);
    if (!product) continue;
    const qty = Math.max(1, Math.min(20, item.quantity));
    lines.push({
      id: item.id,
      slug: product.slug,
      name: product.name,
      nameLatin: product.nameLatin,
      subtitle: product.subtitle,
      image: product.images[0] ?? null,
      price: product.price,
      size: item.size,
      color: item.color,
      quantity: qty,
      lineTotal: product.price * qty,
    });
  }
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const shipping = shippingFor(subtotal);
  return { lines, count, subtotal, shipping, total: subtotal + shipping };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<StoredCartItem[]>(() => readStoredCart());
  const [open, setOpen] = useState(false);

  const commit = useCallback(
    (updater: (prev: StoredCartItem[]) => StoredCartItem[]) => {
      setItems((prev) => {
        const next = updater(prev);
        writeStoredCart(next);
        return next;
      });
    },
    [],
  );

  const refresh = useCallback(async () => {
    setItems(readStoredCart());
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const add = useCallback(
    async (input: AddInput) => {
      const qty = Math.max(1, Math.min(20, Math.floor(input.quantity ?? 1)));
      const lineId = `${input.slug}::${input.size ?? ""}::${input.color ?? ""}`;
      commit((prev) => {
        const match = prev.find((row) => row.id === lineId);
        if (match) {
          return prev.map((row) =>
            row.id === lineId
              ? { ...row, quantity: Math.min(20, row.quantity + qty) }
              : row,
          );
        }
        return [
          ...prev,
          {
            id: lineId,
            slug: input.slug,
            size: input.size,
            color: input.color,
            quantity: qty,
          },
        ];
      });
      setOpen(true);
      return true;
    },
    [commit],
  );

  const update = useCallback(
    async (id: string, quantity: number) => {
      if (quantity <= 0) {
        commit((prev) => prev.filter((row) => row.id !== id));
        return;
      }
      const nextQty = Math.min(20, Math.floor(quantity));
      commit((prev) =>
        prev.map((row) => (row.id === id ? { ...row, quantity: nextQty } : row)),
      );
    },
    [commit],
  );

  const remove = useCallback(
    async (id: string) => {
      commit((prev) => prev.filter((row) => row.id !== id));
    },
    [commit],
  );

  const clear = useCallback(async () => {
    commit(() => []);
  }, [commit]);

  const cart = useMemo(() => buildCartSummary(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      open,
      pending: false,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      refresh,
      add,
      update,
      remove,
      clear,
    }),
    [cart, open, refresh, add, update, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
