# Whatbytes Store

A responsive e-commerce storefront built as part of the Whatbytes frontend assignment.

**Live Demo:** https://whatbytes-store-eta.vercel.app/

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) icons
- React Context for cart state, `localStorage` for persistence
- Deployed on [Vercel](https://vercel.com/)

## Features

- **Product listing (`/`)**: responsive grid (3 columns on desktop, 2 on tablet, 1 on mobile)
- **Filters**: category (All / Electronics / Clothing / Home) and price range (0 to 1000)
- **Search**: case-insensitive string matching on product titles
- **URL-based filters**: state lives in the URL, so filtered views are shareable and survive a refresh
  - Example: `/?category=Electronics&price=0-500&q=phone`
- **Product detail (`/product/[id]`)**: image, title, price, rating, description, category, quantity selector and Add to Cart
- **Cart (`/cart`)**: quantity controls, remove item, price summary
- **Cart persistence**: cart survives page reloads via `localStorage`
- **Empty states**: "No products found" message when filters or search match nothing; empty cart message
- **Header cart badge** showing total item count

## Development (feature-wise)

| # | Feature | What was built |
|---|---------|----------------|
| 1 | **Project setup** | Next.js + TypeScript + Tailwind config, `.gitignore`, base styles and colour tokens |
| 2 | **Layout and data** | Root layout, product data (`data/products.ts`) and product images |
| 3 | **Header and footer** | Logo, search bar, Cart button with badge; navy footer with links and social icons |
| 4 | **Filters with URL state** | Sidebar (category radios, price slider, price input) synced to `?category=`, `?price=` and `?q=` |
| 5 | **Product listing** | Responsive grid, product cards, rating stars, featured card, "No products found" state |
| 6 | **Cart logic** | `CartContext` with add / update quantity / remove, persisted to `localStorage` |
| 7 | **Product detail page** | Dynamic route `/product/[id]` with quantity selector and 404 handling for unknown ids |
| 8 | **Cart page (bonus)** | Item list, quantity controls, remove option, subtotal and total |
| 9 | **Deployment** | Deployed to Vercel, live URL added to this README |

## Project Structure

```
app/
  layout.tsx            Root layout (header, footer, cart provider)
  page.tsx              Home / product listing
  product/[id]/page.tsx Product detail page
  cart/page.tsx         Cart page
components/             Header, Footer, Sidebar, ProductCard, ProductListing, AddToCart, Stars
context/CartContext.tsx Cart state + localStorage persistence
data/products.ts        Product data
public/images/          Product images
```

## Run Locally

```bash
git clone <repo-url>
cd whatbytes-store
npm install
npm run dev
```

Open http://localhost:3000. To check the production build, run `npm run build && npm start`.
