import type { SanityImageSource } from "@sanity/image-url";
import MediaCard from "@/components/designs/MediaCard";
import Reveal from "@/components/common/Reveal";
import { urlFor } from "@/sanity/lib/image";

// DESIGN: "Two Column Grid" — a 2-column grid (2 cols × 2 rows for 4 items).
// Each cell renders a MediaCard image + a title + its points.
export interface TwoColumnGridItem {
  image?: SanityImageSource;
  imageUrl?: string;
  title?: string;
  points?: string[];
}

export interface TwoColumnGridProps {
  title?: string;
  items?: TwoColumnGridItem[];
}

// Static fallback — 4 objects (image + title + 3 points) shown until set in CMS.
const DEFAULT_ITEMS: TwoColumnGridItem[] = [
  { imageUrl: "https://picsum.photos/seed/tcg1/800/600", title: "Item one", points: ["Point one", "Point two", "Point three"] },
  { imageUrl: "https://picsum.photos/seed/tcg2/800/600", title: "Item two", points: ["Point one", "Point two", "Point three"] },
  { imageUrl: "https://picsum.photos/seed/tcg3/800/600", title: "Item three", points: ["Point one", "Point two", "Point three"] },
  { imageUrl: "https://picsum.photos/seed/tcg4/800/600", title: "Item four", points: ["Point one", "Point two", "Point three"] },
];

export default function TwoColumnGrid({
  title,
  items = [],
}: TwoColumnGridProps) {
  const list = items.length > 0 ? items : DEFAULT_ITEMS;

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14 md:py-20">
      {title && (
        <Reveal>
          <h2 className="mb-10 max-w-3xl font-display text-4xl leading-tight tracking-tight text-bone md:text-[56px]">
            {title}
          </h2>
        </Reveal>
      )}

      {/* 2 columns → 4 items = 2 rows */}
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14">
        {list.map((item, i) => {
          const src =
            item.imageUrl ??
            (item.image ? urlFor(item.image).width(900).url() : undefined);
          const points = (item.points ?? []).filter(Boolean);

          return (
            <Reveal key={i} delay={i * 80}>
              {src ? (
                <MediaCard src={src} alt={item.title ?? ""} />
              ) : (
                <div className="aspect-[4/3] w-full rounded-[1.75rem] border border-line bg-surface" />
              )}

              {item.title && (
                <h3 className="mt-5 font-display text-2xl text-bone">
                  {item.title}
                </h3>
              )}

              {points.length > 0 && (
                <ul className="mt-4 space-y-3">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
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
                      <span className="text-base leading-relaxed text-bone/90">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
