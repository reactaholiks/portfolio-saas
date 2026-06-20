"use client";

import { useState } from "react";
import Link from "next/link";

type NavLink = { label: string; href: string };

// Client Component — needs useState + onClick, so it carries "use client".
// This is the only interactive piece of the otherwise-static Header.
export default function MobileMenu({
  links,
  ctaLabel,
  ctaHref,
}: {
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line text-bone"
      >
        <span
          className={`h-px w-5 bg-bone transition-transform duration-300 ${
            open ? "translate-y-[3.5px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-px w-5 bg-bone transition-transform duration-300 ${
            open ? "-translate-y-[3.5px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-20 border-b border-line bg-ink px-6 py-6">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base text-muted transition-colors hover:bg-surface hover:text-bone"
              >
                {link.label}
              </Link>
            ))}
            {ctaLabel && ctaHref && (
              <Link
                href={ctaHref}
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-bronze px-5 py-3 text-center text-sm font-medium text-ink"
              >
                {ctaLabel}
              </Link>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
