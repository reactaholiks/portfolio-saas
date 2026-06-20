"use client";

import { usePathname, useRouter } from "next/navigation";

// Mobile-only back arrow (top-left), shown on every page EXCEPT the landing page.
// Lives in the root layout, so new pages get it automatically.
export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  // Hide on the home/landing page.
  if (pathname === "/") return null;

  const handleBack = () => {
    // Go back if there's history; otherwise fall back to home.
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    // md:hidden → visible only in mobile view (below 768px).
    <div className="md:hidden">
      <div className="mx-auto max-w-6xl px-5 pt-4">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-bronze/50 hover:text-bronze"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
