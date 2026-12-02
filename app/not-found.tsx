import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <Link className="wordmark" href="/"><span className="wordmark-mark">S</span>shipyard<span className="wordmark-period">.</span></Link>
      <div className="not-found-art" aria-hidden="true">🧭</div>
      <p className="eyebrow">A little off course</p>
      <h1>That one got<br /><span>away from us.</span></h1>
      <p className="not-found-copy">We couldn’t find a product at this address. Let’s get you back to the good stuff.</p>
      <Link className="button button-dark" href="/">Back to the collection <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
