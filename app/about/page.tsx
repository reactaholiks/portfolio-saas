import type { Metadata } from "next";
import TechStack from "@/components/designs/TechStack";

export const metadata: Metadata = {
  title: "About — Adrian Cole",
  description: "The tools and technologies I work with.",
};

export default function AboutPage() {
  return <TechStack />;
}
