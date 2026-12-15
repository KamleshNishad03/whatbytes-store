export type Product = { id: number; title: string; price: number; category: "Electronics" | "Clothing" | "Home"; image: string; description: string; rating: number; featured?: boolean };
const d = "Lorem ipsum dolor amet, consectetur euisagend.";
export const products: Product[] = [
  { id: 1, title: "Running Shoes", price: 99, category: "Clothing", image: "/images/running-shoes.png", description: d, rating: 4 },
  { id: 2, title: "Wireless Headphones", price: 129, category: "Electronics", image: "/images/headphones.png", description: d, rating: 4.5 },
  { id: 3, title: "Backpack", price: 129, category: "Home", image: "/images/backpack.png", description: d, rating: 4 },
  { id: 4, title: "Smartwatch", price: 249, category: "Electronics", image: "/images/smartwatch.png", description: d, rating: 4 },
  { id: 5, title: "Sunglasses", price: 149, category: "Clothing", image: "/images/sunglasses.png", description: d, rating: 3.5 },
  { id: 6, title: "Digital Camera", price: 499, category: "Electronics", image: "/images/camera.png", description: d, rating: 4.5 },
  { id: 7, title: "T-shirt", price: 29, category: "Clothing", image: "/images/tshirt.png", description: d, rating: 4 },
  { id: 8, title: "Smartphone", price: 699, category: "Electronics", image: "/images/smartphone.png", description: d, rating: 4.5, featured: true },
];
