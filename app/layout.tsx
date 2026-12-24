import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Good food, good mood",
  description: "A little inspiration for your table. Find fresh recipes for every day.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <header className="site-header">
          <div className="nav-inner page-shell">
            <a className="brand" href="/" aria-label="NextBites home">
              <span className="brand-mark" aria-hidden="true">n</span>
              <span>next<span className="brand-bites">bites</span></span>
              <span className="brand-period">.</span>
            </a>
            <nav className="primary-nav" aria-label="Main navigation">
              <a className="nav-link nav-link-active" href="#recipes">Recipes</a>
              <a className="nav-link" href="#about">Our table</a>
            </nav>
            <a className="nav-cta" href="#recipes">
              Let&apos;s cook <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="page-shell footer-inner">
            <a className="brand footer-brand" href="/" aria-label="NextBites home">
              <span className="brand-mark" aria-hidden="true">n</span>
              <span>next<span className="brand-bites">bites</span></span>
              <span className="brand-period">.</span>
            </a>
            <span>Good food, good mood. © 2026 NextBites</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
