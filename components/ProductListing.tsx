"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import Sidebar from "./Sidebar";
import ProductCard from "./ProductCard";
export default function ProductListing() {
  const router = useRouter(); const sp = useSearchParams();
  const category = sp.get("category") ?? "All";
  const max = Number((sp.get("price") ?? "0-1000").split("-")[1]) || 1000;
  const q = (sp.get("q") ?? "").toLowerCase();
  const update = (k: string, v: string, def: string) => {
    const p = new URLSearchParams(sp.toString());
    v === def ? p.delete(k) : p.set(k, v);
    router.replace(`/?${p.toString()}`, { scroll: false });
  };
  const list = products.filter((p) => (category === "All" || p.category === category) && p.price <= max && p.title.toLowerCase().includes(q));
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-8 md:px-10 lg:flex-row">
      <Sidebar category={category} max={max} onCategory={(c) => update("category", c, "All")} onMax={(n) => update("price", `0-${n}`, "0-1000")} />
      <section className="flex-1">
        <h1 className="mb-5 text-3xl font-bold">Product Listing</h1>
        {list.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          : <p className="rounded-xl bg-white p-8 text-center">No products found. Try changing the filters or search.</p>}
      </section>
    </div>
  );
}
