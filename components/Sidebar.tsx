"use client";
const cats = ["All", "Electronics", "Clothing", "Home"];
type Props = { category: string; max: number; onCategory: (c: string) => void; onMax: (n: number) => void };
export default function Sidebar({ category, max, onCategory, onMax }: Props) {
  return (
    <aside className="w-full space-y-5 lg:w-60 lg:shrink-0">
      <div className="rounded-xl bg-brand p-5 text-white">
        <h2 className="text-xl font-semibold">Filters</h2>
        <h3 className="mt-4 font-medium">Category</h3>
        <div className="mt-2 space-y-2">{cats.map((c) => (
          <label key={c} className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name="cat1" checked={category === c} onChange={() => onCategory(c)} className="h-4 w-4 accent-white" />{c}
          </label>))}</div>
        <h3 className="mt-5 font-medium">Price</h3>
        <input type="range" min={0} max={1000} value={max} onChange={(e) => onMax(+e.target.value)} className="mt-2 w-full accent-white" />
        <div className="flex justify-between text-sm"><span>0</span><span>{max}</span></div>
      </div>
      <div className="rounded-xl bg-white p-5">
        <h3 className="text-lg font-bold">Category</h3>
        <div className="mt-2 space-y-2">{cats.map((c) => (
          <label key={c} className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name="cat2" checked={category === c} onChange={() => onCategory(c)} className="h-4 w-4 accent-blue-600" />{c}
          </label>))}</div>
        <h3 className="mt-4 text-lg font-bold">Price</h3>
        <input type="number" min={0} max={1000} value={max} onChange={(e) => onMax(Math.min(1000, +e.target.value))} className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
      </div>
    </aside>
  );
}
