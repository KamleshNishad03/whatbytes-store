"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
type Item = { id: number; qty: number };
type Ctx = { items: Item[]; count: number; add: (id: number, qty?: number) => void; setQty: (id: number, qty: number) => void; remove: (id: number) => void };
const CartCtx = createContext<Ctx | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("cart") || "[]")); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("cart", JSON.stringify(items)); }, [items, ready]);
  const add = (id: number, qty = 1) => setItems((p) => p.some((i) => i.id === id) ? p.map((i) => i.id === id ? { ...i, qty: i.qty + qty } : i) : [...p, { id, qty }]);
  const setQty = (id: number, qty: number) => setItems((p) => qty < 1 ? p.filter((i) => i.id !== id) : p.map((i) => i.id === id ? { ...i, qty } : i));
  const remove = (id: number) => setItems((p) => p.filter((i) => i.id !== id));
  return <CartCtx.Provider value={{ items, count: items.reduce((s, i) => s + i.qty, 0), add, setQty, remove }}>{children}</CartCtx.Provider>;
}
export const useCart = () => { const c = useContext(CartCtx); if (!c) throw new Error("CartProvider missing"); return c; };
