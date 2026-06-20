import type { SanityImageSource } from "@sanity/image-url";
import Reveal from "@/components/common/Reveal";
import { urlFor } from "@/sanity/lib/image";

// DESIGN: "Projects Grid" — a header (title + stat) and a grid of
// content-on-media cards (media + badge + overlapping dark card with points).
export interface ProjectsGridItem {
  badge?: string;
  title?: string;
  points?: string[];
  image?: SanityImageSource;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ProjectsGridProps {
  title?: string;
  statValue?: string;
  statLabel?: string;
  items?: ProjectsGridItem[];
}

const GRADIENTS = ["from-[#5a4a32] to-[#16140f]", "from-[#2d4356] to-[#16140f]"];

const DEFAULT_ITEMS: ProjectsGridItem[] = [
  {
    badge: "Development",
    title: "MERN & AI Studio",
    points: [
      "First key point goes here",
      "Second key point goes here",
      "Third key point goes here",
    ],
  },
  {
    badge: "Design",
    title: "Web Design & UI",
    points: [
      "Component-driven layouts",
      "Responsive by default",
      "Accessible color contrast",
    ],
  },
];

export default function ProjectsGrid({
  title = "My Projects",
  statValue = "5+",
  statLabel = "Years of Experience",
  items,
}: ProjectsGridProps) {
  const list = items?.length ? items : DEFAULT_ITEMS;

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
      {/* Header — title + stat */}
      <Reveal className="flex items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-bone md:text-[56px]">
          {title}
        </h2>
        {statValue && (
          <div className="flex flex-none items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-bone md:text-4xl">
              {statValue}
            </span>
            <span className="max-w-[90px] text-xs leading-tight text-muted">
              {statLabel}
            </span>
          </div>
        )}
      </Reveal>

      {/* Cards */}
      <div className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-2">
        {list.map((item, i) => {
          const src =
            item.imageUrl ??
            (item.image ? urlFor(item.image).width(900).url() : undefined);
          const pts = (item.points ?? []).filter(Boolean);
          const gradient = GRADIENTS[i % GRADIENTS.length];

          return (
            <Reveal key={i} delay={i * 80} className="relative">
              {/* Media + badge */}
              <div
                className={`relative h-[300px] w-full overflow-hidden rounded-[1.5rem] sm:h-[340px] lg:w-[60%] ${
                  src ? "" : `bg-gradient-to-br ${gradient}`
                }`}
              >
                {src && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={item.imageAlt ?? ""}
                    className="h-full w-full object-cover"
                  />
                )}
                {item.badge && (
                  <span className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.18em] text-white">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Dark content card overlapping the right */}
              <div className="relative z-10 mx-4 -mt-16 rounded-[1.25rem] border border-white/10 bg-[#16140f] p-6 shadow-2xl shadow-black/50 sm:p-7 lg:absolute lg:right-0 lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[58%] lg:-translate-y-1/2">
                {item.title && (
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                )}
                <ul className="mt-5 space-y-3.5">
                  {pts.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-bronze/15 text-bronze">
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
                      <span className="text-sm text-white/85 sm:text-base">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
