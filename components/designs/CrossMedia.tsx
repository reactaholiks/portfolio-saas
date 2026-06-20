import Link from "next/link";
import type { SanityImageSource } from "@sanity/image-url";
import Reveal from "@/components/common/Reveal";
import { urlFor } from "@/sanity/lib/image";

// DESIGN: "Cross Media" — section heading on top, left content (eyebrow + title +
// arrow button), and a slanted "cross" image on the right (clip-path skew).
export interface CrossMediaProps {
  sectionTitle?: string;
  eyebrow?: string;
  title?: string;
  image?: SanityImageSource;
  imageUrl?: string;
  imageAlt?: string;
  ctaHref?: string;
}

export default function CrossMedia({
  sectionTitle = "Latest Project",
  eyebrow = "WordPress",
  title = "Website WordPress Core Coding.",
  image,
  imageUrl,
  imageAlt = "",
  ctaHref = "#",
}: CrossMediaProps) {
  const src =
    imageUrl ??
    (image ? urlFor(image).width(1300).url() : undefined) ??
    "https://picsum.photos/seed/crossmedia/1300/1000";

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
      {sectionTitle && (
        <Reveal>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-bone md:text-[56px]">
            {sectionTitle}
          </h2>
        </Reveal>
      )}

      <Reveal
        delay={80}
        className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16"
      >
        {/* Left — eyebrow, title, arrow button */}
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {eyebrow}
            </p>
          )}
          {title && (
            <h3 className="mt-5 max-w-md font-display text-3xl font-bold leading-tight tracking-tight text-bone md:text-4xl">
              {title}
            </h3>
          )}
          <Link
            href={ctaHref}
            aria-label="View project"
            className="mt-9 flex h-14 w-14 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-bronze hover:text-bronze"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>
        </div>

        {/* Right — colored panel with the FULL image tilted in 3D ("cross").
            No overflow-hidden, so the whole tilted image stays visible. */}
        <div className="rounded-2xl bg-gradient-to-br from-bronze/30 via-surface to-ink p-6 sm:p-8">
          <div className="flex justify-center [perspective:2400px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={imageAlt}
              className="h-auto w-full rounded-lg object-contain shadow-2xl shadow-black/50 [transform-origin:center] [transform:rotateY(-11deg)_rotateX(2deg)_scale(0.92)]"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
