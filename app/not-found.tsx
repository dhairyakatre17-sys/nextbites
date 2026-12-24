import Link from "next/link";

export default function NotFound() {
  return (
    <main className="status-page page-shell">
      <span className="status-mark" aria-hidden="true">✳</span>
      <p className="eyebrow">404 · Page not found</p>
      <h1>This recipe isn&apos;t on the menu.</h1>
      <p>We couldn&apos;t find that page. There are plenty of other good recipes to explore.</p>
      <Link className="button button-dark" href="/">Back to home <span aria-hidden="true">←</span></Link>
    </main>
  );
}
