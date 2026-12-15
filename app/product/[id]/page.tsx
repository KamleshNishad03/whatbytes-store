import { notFound } from "next/navigation";
import { products } from "@/data/products";
import Stars from "@/components/Stars";
import AddToCart from "@/components/AddToCart";
export default function ProductPage({ params }: { params: { id: string } }) {
  const p = products.find((x) => x.id === Number(params.id));
  if (!p) notFound();
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-2 md:px-10">
      <div className="grid place-items-center rounded-xl bg-white p-8"><img src={p.image} alt={p.title} className="max-h-96 object-contain" /></div>
      <div>
        <h1 className="text-3xl font-bold">{p.title}</h1>
        <p className="mt-2 text-2xl font-bold">${p.price}</p>
        <div className="mt-2"><Stars rating={p.rating} /></div>
        <p className="mt-4">{p.description}</p>
        <p className="mt-4 text-sm">Category</p><p className="font-medium">{p.category}</p>
        <AddToCart id={p.id} />
      </div>
    </div>
  );
}
