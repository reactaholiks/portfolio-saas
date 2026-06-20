/* eslint-disable @typescript-eslint/no-explicit-any */
import { client } from "@/sanity/lib/client";

// Pulls the chatbot's knowledge from ALL Sanity content (settings + every page)
// — no separate "portfolio" doc, so the bot is always up to date with the site.
const CONTEXT_QUERY = `{
  "site": *[_id == "settings"][0]{ header{logoText}, footer{tagline, socials[]{label, url}} },
  "pages": *[_type == "page" && defined(slug.current)]{ title, "slug": slug.current, sections }
}`;

// Recursively extract every string value (skips _type/_key/etc. internal keys).
function extractText(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(extractText);
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .filter(([key]) => !key.startsWith("_"))
      .flatMap(([, v]) => extractText(v));
  }
  return [];
}

export async function getChatContext(): Promise<string> {
  let data: any = null;
  try {
    data = await client.fetch(CONTEXT_QUERY, {}, { next: { revalidate: 60 } });
  } catch (error) {
    console.error("Chat context fetch failed:", error);
  }
  if (!data) return "";

  const parts: string[] = [];

  if (data.site?.header?.logoText) parts.push(`Site: ${data.site.header.logoText}`);
  if (data.site?.footer?.tagline) parts.push(`Tagline: ${data.site.footer.tagline}`);
  const socials = data.site?.footer?.socials;
  if (socials?.length) {
    parts.push(
      "Links: " + socials.map((s: any) => `${s.label} (${s.url})`).join(", "),
    );
  }

  for (const page of data.pages ?? []) {
    const text = extractText(page.sections).join(" ").trim();
    parts.push(`Page "${page.title}" (/${page.slug}):\n${text || "(no text yet)"}`);
  }

  return parts.join("\n\n");
}
