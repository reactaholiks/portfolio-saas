import Link from "next/link";
import type { SanityImageSource } from "@sanity/image-url";
import MediaCard from "@/components/designs/MediaCard";
import Reveal from "@/components/common/Reveal";
import { urlFor } from "@/sanity/lib/image";

// DESIGN: normal two-column — media on one side, content (title + points +
// buttons) on the other. Default: media left, content right.
export interface FeatureSectionProps {
  title: string;
  description?: string;
  bullets?: string[];
  image?: SanityImageSource;
  imageUrl?: string;
  imageAlt?: string;
  mediaSide?: "left" | "right";
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function FeatureSection({
  title,
  description,
  bullets,
  image,
  imageUrl,
  imageAlt = "",
  mediaSide = "left",
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: FeatureSectionProps) {
  const mediaRight = mediaSide === "right";
  const src = imageUrl ?? (image ? urlFor(image).width(1200).url() : undefined);

  // Bullet points — drop empties, fall back to 3 static points until set in CMS.
  const points = (bullets ?? []).filter(Boolean);
  const shownPoints =
    points.length > 0
      ? points
      : [
          "End-to-end delivery from the first sketch to the final deploy — nothing left half-finished, and every detail considered.",
          "Clear, regular communication so you always know exactly where things stand and what's coming next.",
          "Production-grade, accessible, and fast work that's built to scale gracefully as your needs grow over time.",
        ];

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 md:py-20">
      {title && (
        <Reveal>
          <h2 className="mb-10 max-w-3xl font-display text-4xl leading-tight tracking-tight text-bone md:text-[56px]">
            {title}
          </h2>
        </Reveal>
      )}

      <Reveal className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Media */}
        <div className={mediaRight ? "lg:order-2" : "lg:order-1"}>
          {src ? (
            <MediaCard src={src} alt={imageAlt} />
          ) : (
            <div className="aspect-[4/3] w-full rounded-[1.75rem] border border-line bg-surface" />
          )}
        </div>

        {/* Content */}
        <div className={mediaRight ? "lg:order-1" : "lg:order-2"}>
          {description && (
            <h3 className="font-display text-[30px] leading-snug text-bone">
              {description}
            </h3>
          )}

          <h4 className="mt-8 font-display text-xl text-bone">
            What you&apos;ll get
          </h4>

          <ul className="mt-4 space-y-4">
            {shownPoints.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-bronze/15 text-bronze">
                  <svg
                    viewBox="0 0 12 12"
                    className="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.5 6.5 5 9l4.5-5.5" />
                  </svg>
                </span>
                <span className="text-base leading-relaxed text-bone/90 sm:text-lg">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>

          {(primaryCtaLabel || secondaryCtaLabel) && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {primaryCtaLabel && primaryCtaHref && (
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-bone"
                >
                  {primaryCtaLabel}
                  <span aria-hidden>→</span>
                </Link>
              )}
              {secondaryCtaLabel && secondaryCtaHref && (
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex items-center rounded-full border border-bronze/50 px-6 py-3 text-sm font-medium text-bone transition-colors hover:bg-bronze hover:text-ink"
                >
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
