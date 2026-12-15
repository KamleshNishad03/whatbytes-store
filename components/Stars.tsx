import { Star, StarHalf } from "lucide-react";
export default function Stars({ rating }: { rating: number }) {
  return <div className="flex text-[#3b5b8c]">{[1, 2, 3, 4, 5].map((n) => rating >= n ? <Star key={n} className="h-4 w-4 fill-current" /> : rating >= n - 0.5 ? <StarHalf key={n} className="h-4 w-4 fill-current" /> : <Star key={n} className="h-4 w-4 opacity-30" />)}</div>;
}
