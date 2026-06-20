import Link from "next/link";
import type { NavLink, SiteSettings } from "@/lib/settings";

// Server Component — receives footer data + nav links (from Sanity, with fallback).
export default function Footer({
  footer,
  navLinks,
  logoText,
}: {
  footer: SiteSettings["footer"];
  navLinks: NavLink[];
  logoText: string;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-bronze/40 font-display text-lg text-bronze">
                {logoText.charAt(0)}
              </span>
              <span className="font-display text-lg text-bone">{logoText}</span>
            </Link>
            {footer.tagline && (
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                {footer.tagline}
              </p>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-bronze">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-bronze">
              Elsewhere
            </h3>
            <ul className="mt-5 space-y-3">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-bone"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {footer.copyright}
          </p>
          <p>
            Built with <span className="font-mono text-bronze">Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
