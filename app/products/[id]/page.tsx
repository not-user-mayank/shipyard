import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) return { title: "Product not found | ShipYard" };

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  return (
    <main>
      <nav className="topbar page-shell" aria-label="Main navigation">
        <Link className="wordmark" href="/" aria-label="ShipYard home"><span className="wordmark-mark">S</span>shipyard<span className="wordmark-period">.</span></Link>
        <Link className="topbar-link" href="/#catalog">Shop the collection <span aria-hidden="true">↗</span></Link>
      </nav>

      <div className="detail-wrap page-shell">
        <Link className="back-link" href="/"><span aria-hidden="true">←</span> Back to all products</Link>
        <article className="detail-card">
          <div className="detail-art" style={{ "--product-accent": product.accent } as React.CSSProperties}>
            <span className="product-label">{product.label}</span>
            <span className="detail-emoji" aria-hidden="true">{product.emoji}</span>
            <span className="art-orbit art-orbit-one" aria-hidden="true" />
            <span className="art-orbit art-orbit-two" aria-hidden="true" />
            <span className="detail-art-note">SHIPYARD FIELD GOODS / 2026</span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow">{product.category} <span className="slash">/</span> {product.label}</p>
            <h1>{product.name}<span className="wordmark-period">.</span></h1>
            <p className="detail-tagline">{product.tagline}</p>
            <p className="detail-price">${product.price}<span> USD</span></p>
            <p className="detail-description">{product.description}</p>
            <div className="spec-block">
              <h2>Good to know</h2>
              <ul>{product.specs.map((spec) => <li key={spec}><span aria-hidden="true">✳</span>{spec}</li>)}</ul>
            </div>
            <Link className="button button-dark detail-button" href="/#catalog">Find your next thing <span aria-hidden="true">↗</span></Link>
            <p className="shipping-note"><span aria-hidden="true">↗</span> Ships free on orders over $75</p>
          </div>
        </article>
        <div className="detail-footer"><span>01 / 08 — A THOUGHTFUL THING</span><Link href="/#catalog">Keep exploring <span aria-hidden="true">↗</span></Link></div>
      </div>
      <footer className="footer page-shell"><Link className="wordmark" href="/" aria-label="ShipYard home"><span className="wordmark-mark">S</span>shipyard<span className="wordmark-period">.</span></Link><span>© 2026 ShipYard Supply Co.</span><span>Made for the long way around.</span></footer>
    </main>
  );
}
