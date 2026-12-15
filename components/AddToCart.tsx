"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
export default function AddToCart({ id }: { id: number }) {
  const { add } = useCart(); const [qty, setQty] = useState(1);
  return (
    <div className="mt-6 flex items-center gap-4">
      <div className="flex items-center rounded-lg border border-slate-300 bg-white">
        <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2">−</button>
        <span className="w-8 text-center">{qty}</span>
        <button onClick={() => setQty(qty + 1)} className="px-3 py-2">+</button>
      </div>
      <button onClick={() => add(id, qty)} className="rounded-lg bg-brand px-8 py-3 font-semibold text-white hover:bg-navy">Add to Cart</button>
    </div>
  );
}
