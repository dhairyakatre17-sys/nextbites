"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="status-page page-shell" role="alert">
      <span className="status-mark" aria-hidden="true">✳</span>
      <p className="eyebrow">Something went wrong</p>
      <h1>Let&apos;s give it another try.</h1>
      <p>We couldn&apos;t load this page. Try again or head back to the recipe collection.</p>
      <div className="status-actions">
        <button className="button button-dark" type="button" onClick={reset}>Try again</button>
        <Link className="button status-secondary" href="/">Back to home</Link>
      </div>
    </main>
  );
}
