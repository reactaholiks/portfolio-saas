import Link from "next/link";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import type { SiteSettings } from "@/lib/settings";

// Server Component — receives header data (from Sanity Site Settings, with fallback).
export default function Header({ header }: { header: SiteSettings["header"] }) {
  const { logoText, navLinks, ctaLabel, ctaHref } = header;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        {/* Monogram + name */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-bronze/40 font-display text-lg text-bronze">
            {logoText.charAt(0)}
          </span>
          <span className="font-display text-lg tracking-tight text-bone">
            {logoText}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-bone"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Desktop CTA */}
          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="hidden rounded-full bg-bronze px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-bone md:inline-flex"
            >
              {ctaLabel}
            </Link>
          )}

          {/* Mobile menu (client) */}
          <MobileMenu links={navLinks} ctaLabel={ctaLabel} ctaHref={ctaHref} />
        </div>
      </div>
    </header>
  );
}
