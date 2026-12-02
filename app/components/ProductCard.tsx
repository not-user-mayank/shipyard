import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-card-art" style={{ "--product-accent": product.accent } as React.CSSProperties}>
        <span className="product-label">{product.label}</span>
        <span className="product-emoji" aria-hidden="true">{product.emoji}</span>
        <span className="art-orbit art-orbit-one" aria-hidden="true" />
        <span className="art-orbit art-orbit-two" aria-hidden="true" />
      </div>
      <div className="product-card-copy">
        <div className="product-meta">
          <span className="eyebrow">{product.category}</span>
          <span className="product-price">${product.price}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.tagline}</p>
        <span className="card-link">Explore product <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  );
}
