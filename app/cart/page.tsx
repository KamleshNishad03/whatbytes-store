"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
export default function CartPage() {
  const { items, setQty, remove } = useCart();
  const rows = items.map((i) => ({ ...i, p: products.find((x) => x.id === i.id)! })).filter((r) => r.p);
  const total = rows.reduce((s, r) => s + r.p.price * r.qty, 0);
  if (!rows.length) return <div className="mx-auto max-w-6xl px-6 py-16 text-center"><p>Your cart is empty.</p><Link href="/" className="mt-4 inline-block rounded-lg bg-brand px-6 py-2 text-white">Continue shopping</Link></div>;
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:px-10 lg:grid-cols-[1fr_320px]">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        {rows.map(({ p, qty }) => (
          <div key={p.id} className="flex items-center gap-4 rounded-xl bg-white p-4">
            <img src={p.image} alt={p.title} className="h-20 w-20 object-contain" />
            <div className="flex-1"><p className="font-semibold">{p.title}</p><p>${p.price}</p></div>
            <div className="flex items-center rounded-lg border">
              <button onClick={() => setQty(p.id, qty - 1)} className="px-3 py-1">−</button><span className="w-6 text-center">{qty}</span><button onClick={() => setQty(p.id, qty + 1)} className="px-3 py-1">+</button>
            </div>
            <button onClick={() => remove(p.id)} aria-label="Remove" className="text-red-600"><Trash2 className="h-5 w-5" /></button>
          </div>))}
      </div>
      <div className="h-fit rounded-xl bg-brand p-5 text-white">
        <h2 className="text-xl font-semibold">Summary</h2>
        <div className="mt-4 flex justify-between"><span>Subtotal</span><span>${total}</span></div>
        <div className="mt-2 flex justify-between border-t border-white/30 pt-2 font-bold"><span>Total</span><span>${total}</span></div>
      </div>
    </div>
  );
}
