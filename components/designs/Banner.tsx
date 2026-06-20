import Link from "next/link";
import type { SanityImageSource } from "@sanity/image-url";
import SplitText from "@/components/common/SplitText";
import { urlFor } from "@/sanity/lib/image";

export interface BannerSlide {
  image?: SanityImageSource;
  imageUrl?: string;
  text?: string;
  alt?: string;
}

export interface BannerItem {
  image?: SanityImageSource;
  imageUrl?: string;
  title?: string;
  description?: string;
  alt?: string;
}

// DESIGN: "Banner" (hero) — split layout: text on the left, image boxed on the right.
export interface BannerProps {
  title?: string;
  description?: string;
  slides?: BannerSlide[];
  items?: BannerItem[];
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function Banner({
  title = "Welcome",
  description,
  slides,
  items,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: BannerProps) {
  const source = ((slides?.length ? slides : items) ?? []) as Array<
    BannerSlide & BannerItem
  >;
  const first = source[0];
  const src =
    first?.imageUrl ??
    (first?.image ? urlFor(first.image).width(1800).url() : undefined);
  const alt = first?.alt ?? "";

  return (
    <section className="w-full pb-10 sm:pb-14">
      <div className="grid items-center gap-8 border-y border-line bg-gradient-to-br from-bronze/20 via-surface to-ink p-7 sm:p-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
        {/* Text — left */}
        <div className="flex flex-col justify-center pl-8 sm:pl-24">
          <SplitText
            tag="h1"
            text={title}
            className="font-display text-5xl leading-[1.05] tracking-tight text-bone sm:text-6xl lg:text-7xl"
            textAlign="left"
            splitType="chars"
            delay={40}
            duration={0.7}
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
          />
          {description && (
            <p
              className="reveal mt-5 max-w-2xl text-lg leading-relaxed text-bone/70 sm:text-xl"
              style={{ animationDelay: "0.12s" }}
            >
              {description}
            </p>
          )}
          {(primaryCtaLabel || secondaryCtaLabel) && (
            <div
              className="reveal mt-7 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.24s" }}
            >
              {primaryCtaLabel && primaryCtaHref && (
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-bronze px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-bone"
                >
                  {primaryCtaLabel}
                  <span aria-hidden>→</span>
                </Link>
              )}
              {secondaryCtaLabel && secondaryCtaHref && (
                <Link
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-bone"
                >
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Image — right */}
        <div className="relative ml-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[1.25rem] border border-line md:mr-24">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-surface" />
          )}
        </div>
      </div>
    </section>
  );
}
