import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Everyday Recipe Collection",
  description: "Browse and search easy everyday recipes on NextBites, with ingredients and step-by-step cooking instructions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <header className="site-header">
          <div className="nav-inner page-shell">
            <Link className="brand" href="/" aria-label="NextBites home">
              <span className="brand-mark" aria-hidden="true">n</span>
              <span>next<span className="brand-bites">bites</span></span>
              <span className="brand-period">.</span>
            </Link>
            <nav className="primary-nav" aria-label="Main navigation">
              <Link className="nav-link nav-link-active" href="/#recipes">Recipes</Link>
              <Link className="nav-link" href="/#about">Our table</Link>
            </nav>
            <Link className="nav-cta" href="/#recipes">
              Let&apos;s cook <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="page-shell footer-inner">
            <Link className="brand footer-brand" href="/" aria-label="NextBites home">
              <span className="brand-mark" aria-hidden="true">n</span>
              <span>next<span className="brand-bites">bites</span></span>
              <span className="brand-period">.</span>
            </Link>
            <span>Good food, good mood. © 2026 NextBites</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
