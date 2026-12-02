import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main>
      <nav className="topbar page-shell" aria-label="Main navigation">
        <a className="wordmark" href="/" aria-label="ShipYard home"><span className="wordmark-mark">S</span>shipyard<span className="wordmark-period">.</span></a>
        <div className="topbar-note"><span className="status-dot" /> Thoughtful gear for the long way around</div>
        <a className="topbar-link" href="#catalog">Shop the collection <span aria-hidden="true">↓</span></a>
      </nav>

      <section className="hero page-shell">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Made for the in-between</p>
          <h1>Good gear.<br /><span>Further out.</span></h1>
          <p className="hero-description">Considered essentials for wherever the day takes you. Built to move, made to last, ready when you are.</p>
          <a className="button button-dark" href="#catalog">Find your next thing <span aria-hidden="true">↘</span></a>
          <div className="hero-proof"><div className="avatar-stack" aria-hidden="true"><span>J</span><span>A</span><span>M</span></div><span>Loved by <strong>12,000+</strong> good explorers</span></div>
        </div>
        <div className="hero-art" aria-label="A selection of ShipYard gear" role="img">
          <div className="hero-sun" />
          <div className="hero-sticker">take<br />the<br /><em>long way</em></div>
          <div className="hero-product hero-product-shoe">👟</div>
          <div className="hero-product hero-product-bottle">🧴</div>
          <div className="hero-product hero-product-headphones">🎧</div>
          <div className="hero-art-caption"><span>FIELD NOTES — 001</span><span>BUILT FOR THE EVERYDAY OUT THERE</span></div>
        </div>
      </section>

      <section className="promise-strip" aria-label="Our promise">
        <div className="page-shell promise-inner"><span>01 / Made to move</span><span>02 / Less, but better</span><span>03 / Here for the long run</span><span className="promise-mark">✳</span></div>
      </section>

      <section className="catalog page-shell" id="catalog">
        <div className="section-heading">
          <div><p className="eyebrow">The good stuff</p><h2>Pick your next <span>favorite.</span></h2></div>
          <p className="section-intro">A small collection of useful things,<br />chosen for their big outside energy.</p>
        </div>
        <div className="catalog-toolbar"><span>THE COLLECTION <span className="count-pill">{products.length.toString().padStart(2, "0")}</span></span><span>01 — 08 <span aria-hidden="true">↔</span></span></div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="closing-note page-shell">
        <span className="closing-star" aria-hidden="true">✳</span>
        <p>Good things are out there.<br /><span>Go find some.</span></p>
        <a className="button button-light" href="#catalog">Back to the collection <span aria-hidden="true">↑</span></a>
      </section>

      <footer className="footer page-shell"><a className="wordmark" href="/" aria-label="ShipYard home"><span className="wordmark-mark">S</span>shipyard<span className="wordmark-period">.</span></a><span>© 2026 ShipYard Supply Co.</span><span>Made for the long way around.</span></footer>
    </main>
  );
}
