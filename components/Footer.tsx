import { Facebook, Twitter, Instagram } from "lucide-react";
export default function Footer() {
  return (
    <footer className="mt-16 bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-3 md:px-10">
        <div><h4 className="text-lg font-semibold">Filters</h4><p className="mt-4 text-sm">All &nbsp;&nbsp; Electronics</p><p className="mt-8 text-sm">© 2024 American</p></div>
        <div><h4 className="text-lg font-semibold">About Us</h4><p className="mt-4 text-sm">About Us</p><p className="mt-3 text-sm">Contact</p></div>
        <div><h4 className="text-lg font-semibold">Follow Us</h4>
          <div className="mt-4 flex gap-3">{[Facebook, Twitter, Instagram].map((I, k) => <span key={k} className="grid h-8 w-8 place-items-center rounded-full bg-brand"><I className="h-4 w-4" /></span>)}</div>
        </div>
      </div>
    </footer>
  );
}
