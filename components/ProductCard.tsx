"use client";
import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Stars from "./Stars";
export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const btn = "rounded-lg bg-brand font-semibold text-white hover:bg-navy transition-colors";
  if (p.featured) return (
    <div className="flex gap-4 rounded-xl bg-white p-4 sm:col-span-2">
      <Link href={`/product/${p.id}`} className="grid w-2/5 place-items-center"><img src={p.image} alt={p.title} className="max-h-56 object-contain" /></Link>
      <div className="flex flex-1 flex-col">
        <Link href={`/product/${p.id}`} className="text-2xl font-bold">{p.title}</Link>
        <p className="mt-1 text-xl font-bold">${p.price}</p>
        <div className="mt-2"><Stars rating={p.rating} /></div>
        <p className="mt-3 text-sm">{p.description}</p>
        <p className="mt-3 text-sm">Category</p><p className="text-sm">{p.category}</p>
        <button onClick={() => add(p.id)} className={`${btn} mt-auto self-end px-8 py-3 text-lg`}>Add to Cart</button>
      </div>
    </div>
  );
  return (
    <div className="flex flex-col rounded-xl bg-white p-4">
      <Link href={`/product/${p.id}`} className="grid h-32 place-items-center"><img src={p.image} alt={p.title} className="max-h-32 object-contain" /></Link>
      <Link href={`/product/${p.id}`} className="mt-3 font-semibold leading-tight">{p.title}</Link>
      <p className="mt-1 font-bold">${p.price}</p>
      <button onClick={() => add(p.id)} className={`${btn} mt-2 py-2 text-sm`}>Add to Cart</button>
    </div>
  );
}
