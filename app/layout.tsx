import "./globals.css";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
export const metadata = { title: "Whatbytes Store" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <CartProvider>
        <Suspense fallback={<div className="h-20 bg-brand" />}><Header /></Suspense>
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
      </CartProvider>
    </body></html>
  );
}
