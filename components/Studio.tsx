"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

// The actual Studio render. Kept in its own client module so it can be loaded
// browser-only (see app/studio/[[...tool]]/page.tsx).
export default function Studio() {
  return <NextStudio config={config} />;
}
