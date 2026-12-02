# ShipYard

A small product catalog built with Next.js, TypeScript, and the App Router. The home page renders eight products from typed data, and each product has a statically generated detail page.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the catalog. Product detail pages use `/products/<product-id>`, for example `/products/wave-runner`.

## Build for production

```bash
npm run build
npm start
```

## Project structure

- `app/data/products.ts` defines the `Product` type, catalog data, and `getProduct` helper.
- `app/components/ProductCard.tsx` renders a reusable typed product card.
- `app/page.tsx` maps catalog data into a responsive CSS grid.
- `app/products/[id]/page.tsx` renders a product detail route and generates static params.
- `app/not-found.tsx` displays a friendly page for unknown product IDs.
