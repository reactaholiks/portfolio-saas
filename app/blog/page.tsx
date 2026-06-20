import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Adrian Cole",
  description: "Notes on design, brand, and the craft behind the work.",
};

// Stub — to be fleshed out into a real list backed by services/posts.ts.
export default function BlogPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-bronze">
        Blog
      </p>
      <h1 className="font-display text-4xl tracking-tight text-bone md:text-6xl">
        The Journal
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
        Coming soon — notes on design, brand systems, and the process behind the
        work. This is the <span className="font-mono text-bronze">/blog</span>{" "}
        route.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 text-sm text-bone transition-colors hover:text-bronze"
      >
        <span aria-hidden>←</span> Back home
      </Link>
    </section>
  );
}
