import { client } from "@/sanity/lib/client";

export type NavLink = { label: string; href: string };
export type Social = { label: string; url: string };

export type SiteSettings = {
  header: {
    logoText: string;
    navLinks: NavLink[];
    ctaLabel?: string;
    ctaHref?: string;
  };
  footer: {
    tagline?: string;
    socials: Social[];
    copyright?: string;
  };
  chat: {
    enabled: boolean;
    greeting?: string;
  };
};

// GROQ: read the singleton "settings" document.
const SETTINGS_QUERY = `*[_id == "settings"][0]{
  header{ logoText, navLinks[]{label, href}, ctaLabel, ctaHref },
  footer{ tagline, socials[]{label, url}, copyright },
  chat{ enabled, greeting }
}`;

// Used until the CMS has content (and if Sanity is unreachable).
const fallback: SiteSettings = {
  header: {
    logoText: "Adrian Cole",
    navLinks: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    ctaLabel: "Let's talk",
    ctaHref: "/contact",
  },
  footer: {
    tagline:
      "Creative director & visual designer crafting bold identities for brands that refuse to blend in.",
    socials: [
      { label: "Instagram", url: "https://instagram.com" },
      { label: "Dribbble", url: "https://dribbble.com" },
      { label: "LinkedIn", url: "https://linkedin.com" },
      { label: "X / Twitter", url: "https://x.com" },
    ],
    copyright: "Adrian Cole. All rights reserved.",
  },
  chat: {
    enabled: true,
    greeting: "Hey! Ask me anything about this site.",
  },
};

type RawSettings = {
  header?: Partial<SiteSettings["header"]>;
  footer?: Partial<SiteSettings["footer"]>;
  chat?: Partial<SiteSettings["chat"]>;
} | null;

// Single access point — merges CMS data over the fallback, so missing fields
// never break the UI.
export async function getSiteSettings(): Promise<SiteSettings> {
  let data: RawSettings = null;
  try {
    data = await client.fetch<RawSettings>(
      SETTINGS_QUERY,
      {},
      { next: { revalidate: 60 } },
    );
  } catch (error) {
    console.error("Sanity settings fetch failed:", error);
  }

  if (!data) return fallback;

  return {
    header: {
      logoText: data.header?.logoText || fallback.header.logoText,
      navLinks: data.header?.navLinks?.length
        ? data.header.navLinks
        : fallback.header.navLinks,
      ctaLabel: data.header?.ctaLabel || fallback.header.ctaLabel,
      ctaHref: data.header?.ctaHref || fallback.header.ctaHref,
    },
    footer: {
      tagline: data.footer?.tagline || fallback.footer.tagline,
      socials: data.footer?.socials?.length
        ? data.footer.socials
        : fallback.footer.socials,
      copyright: data.footer?.copyright || fallback.footer.copyright,
    },
    chat: {
      // boolean → use ?? so an explicit "false" from the CMS is respected.
      enabled: data.chat?.enabled ?? fallback.chat.enabled,
      greeting: data.chat?.greeting || fallback.chat.greeting,
    },
  };
}
