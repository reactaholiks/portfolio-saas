import type { SanityImageSource } from "@sanity/image-url";
import Reveal from "@/components/common/Reveal";
import { urlFor } from "@/sanity/lib/image";

// DESIGN: "Content on Media" — media on the left (with a badge), and a dark
// content card (title + check points) overlapping its right side.
export interface ContentOnMediaProps {
  eyebrow?: string;
  title?: string;
  points?: string[];
  image?: SanityImageSource;
  imageUrl?: string;
  imageAlt?: string;
}

export default function ContentOnMedia({
  eyebrow = "Featured",
  title = "Full-Stack Masterclass",
  points,
  image,
  imageUrl,
  imageAlt = "",
}: ContentOnMediaProps) {
  const src = imageUrl ?? (image ? urlFor(image).width(1200).url() : undefined);
  const list = (points ?? []).filter(Boolean);
  const shown = list.length
    ? list
    : [
        "End-to-end MERN architecture",
        "AI-assisted development workflow",
        "Production deployment & scaling",
      ];

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 md:py-28">
      <Reveal className="relative">
        {/* Media (left) */}
        <div className="relative overflow-hidden rounded-[1.75rem] lg:w-[62%]">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={imageAlt}
              className="h-[380px] w-full object-cover sm:h-[460px]"
            />
          ) : (
            <div className="h-[380px] w-full bg-gradient-to-br from-[#3a3350] to-[#16140f] sm:h-[460px]" />
          )}
          {eyebrow && (
            <span className="absolute bottom-6 left-6 text-xs font-bold uppercase tracking-[0.18em] text-white">
              {eyebrow}
            </span>
          )}
        </div>

        {/* Dark content card overlapping the right (always dark, like the ref) */}
        <div className="relative z-10 mx-3 -mt-20 rounded-[1.5rem] border border-white/10 bg-[#16140f] p-8 shadow-2xl shadow-black/60 sm:mx-8 sm:p-10 lg:absolute lg:right-0 lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[48%] lg:-translate-y-1/2">
          {title && (
            <h3 className="font-display text-3xl font-bold text-white md:text-4xl">
              {title}
            </h3>
          )}
          <ul className="mt-6 space-y-4">
            {shown.map((p) => (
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
                <span className="text-base text-white/85">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
