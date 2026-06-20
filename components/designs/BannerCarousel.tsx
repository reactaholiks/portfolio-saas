"use client";

import { useState } from "react";

export type CarouselSlide = { src: string; text?: string; alt?: string };

// Client component — arrows + dots need interactivity. Rendered only when the
// banner has more than one slide (see Banner.tsx).
export default function BannerCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [index, setIndex] = useState(0);
  const go = (step: number) =>
    setIndex((index + step + slides.length) % slides.length);
  const current = slides[index];

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-line">
      <div className="h-[440px] w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.alt ?? ""}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Arrows */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-lg text-bone backdrop-blur transition-colors hover:bg-ink"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-lg text-bone backdrop-blur transition-colors hover:bg-ink"
      >
        ›
      </button>

      {/* Caption + dots */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-ink/80 to-transparent p-5">
        <p className="text-sm text-bone">{current.text}</p>
        <div className="flex flex-none gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-bronze" : "w-2 bg-bone/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
