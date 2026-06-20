"use client";

// Scroll-triggered reveal. Wrap any block; it stays hidden until it scrolls
// into view, then slides + fades in. Honors prefers-reduced-motion.
// Pass `delay` (ms) to stagger siblings, `direction` to choose the slide axis
// ("up" default, or "right"/"left"/"down"), and `className` to merge layout
// classes onto the same element (e.g. a grid) instead of adding a wrapper.

import { useEffect, useRef, useState, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

// Where the element starts before sliding into place (offset = hidden state).
const HIDDEN_OFFSET: Record<Direction, string> = {
  up: "translate-y-8",
  down: "-translate-y-8",
  left: "-translate-x-10", // starts left, slides right
  right: "translate-x-10", // starts right, slides left ("from the right")
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition duration-700 ease-out ${
        shown
          ? "translate-x-0 translate-y-0 opacity-100"
          : `${HIDDEN_OFFSET[direction]} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}
