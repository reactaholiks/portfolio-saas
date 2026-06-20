import { client } from "@/sanity/lib/client";
import type { Section } from "@/components/SectionRenderer";

export type Page = {
  title: string;
  sections: Section[];
};

// Fetch one page by slug, with all its sections (each keeps its _type + _key).
// Tolerant of slugs saved with a leading slash (e.g. "/about" matches "about").
const PAGE_QUERY = `*[_type == "page" && (slug.current == $slug || slug.current == "/" + $slug)][0]{
  title,
  sections[]{ ..., _type, _key }
}`;

const SLUGS_QUERY = `*[_type == "page" && defined(slug.current)]{ "slug": slug.current }`;

// The home page = the page with slug "home" (tolerates "/home" or "/").
// Rendered at "/".
const HOME_QUERY = `*[_type == "page" && slug.current in ["home", "/home", "/"]][0]{
  title,
  sections[]{ ..., _type, _key }
}`;

export async function getPage(slug: string): Promise<Page | null> {
  try {
    return await client.fetch<Page | null>(
      PAGE_QUERY,
      { slug },
      { next: { revalidate: 60 } },
    );
  } catch (error) {
    console.error("getPage failed:", error);
    return null;
  }
}

export async function getPageSlugs(): Promise<string[]> {
  try {
    const rows = await client.fetch<{ slug: string }[]>(SLUGS_QUERY);
    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}

export async function getHomePage(): Promise<Page | null> {
  try {
    return await client.fetch<Page | null>(
      HOME_QUERY,
      {},
      { next: { revalidate: 60 } },
    );
  } catch (error) {
    console.error("getHomePage failed:", error);
    return null;
  }
}
