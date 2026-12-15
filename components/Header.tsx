"use client";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
export default function Header() {
  const { count } = useCart();
  const router = useRouter(); const path = usePathname(); const sp = useSearchParams();
  const onSearch = (v: string) => {
    const p = new URLSearchParams(sp.toString());
    v ? p.set("q", v) : p.delete("q");
    router.replace(`/?${p.toString()}`);
  };
  return (
    <header className="bg-brand">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-5 md:px-10">
        <Link href="/" className="text-3xl font-bold text-white">Logo</Link>
        <div className="relative mx-auto w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
          <input defaultValue={path === "/" ? sp.get("q") ?? "" : ""} onChange={(e) => onSearch(e.target.value)} placeholder="Search for products..." className="w-full rounded-lg border border-white/50 bg-transparent py-2.5 pl-10 pr-3 text-sm text-white placeholder-white/90 outline-none focus:border-white" />
        </div>
        <Link href="/cart" className="relative flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white">
          <ShoppingCart className="h-4 w-4" /> Cart
          {count > 0 && <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-brand">{count}</span>}
        </Link>
      </div>
    </header>
  );
}
