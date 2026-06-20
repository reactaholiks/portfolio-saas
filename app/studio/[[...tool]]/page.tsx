"use client";

import dynamic from "next/dynamic";

// Sanity Studio is client-only and must NOT be evaluated during the server
// build (it would throw "createContext is not a function"). Loading it with
// ssr:false guarantees it runs only in the browser. Access is still gated by
// Sanity's own login — only invited project members can get in.
const Studio = dynamic(() => import("@/components/Studio"), { ssr: false });

export default function StudioPage() {
  return <Studio />;
}
