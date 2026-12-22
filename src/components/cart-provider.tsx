"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, DeliveryZone, Product } from "@/types/store";
import { resolveCartItems, cartSubtotal } from "@/lib/utils";

/**
 * Persistent shopping cart.
 * The product catalog is injected from the server page (fetched through the
 * store-service layer) so the storefront, the API routes and the future
 * Phase 2 admin all read the same data layer. Cart state lives in React
 * context and is mirrored to localStorage client-side only (no hydration
 * mismatches).
 */
export interface CartContextValue {
  items: CartItem[];
  lines: ReturnType<typeof resolveCartItems>["lines"];
  subtotal: number;
  count: number;
  catalog: Product[];
  zones: DeliveryZone[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: CartItem) => void;
  setQuantity: (index: number, quantity: number) => void;
  removeItem: (index: number) => void;
  clearCart: () => void;
  hydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "csk-cart-v1";

export function CartProvider({
  children,
  products,
  zones,
}: {
  children: ReactNode;
  products: Product[];
  zones: DeliveryZone[];
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* corrupted storage — start fresh */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage blocked — cart stays in memory */
    }
  }, [items, hydrated]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === item.productId &&
          i.variantId === item.variantId &&
          i.colorId === item.colorId,
      );
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(20, next[idx].quantity + item.quantity),
        };
        return next;
      }
      return [...prev, item];
    });
  }, []);

  const setQuantity = useCallback((index: number, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((_, i) => i !== index);
      const next = [...prev];
      next[index] = { ...next[index], quantity: Math.min(20, quantity) };
      return next;
    });
  }, []);

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const { lines } = useMemo(() => resolveCartItems(items, products), [items, products]);
  const subtotal = useMemo(() => cartSubtotal(lines), [lines]);
  const count = useMemo(() => items.reduce((n, i) => n + i.quantity, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      lines,
      subtotal,
      count,
      catalog: products,
      zones,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      hydrated,
    }),
    [items, lines, subtotal, count, products, zones, isOpen, addItem, setQuantity, removeItem, clearCart, hydrated],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
