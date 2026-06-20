import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPage, getHomePage, getPageSlugs } from "@/lib/pages";
import SectionRenderer from "@/components/SectionRenderer";
import EmptyState from "@/components/common/EmptyState";
import CrossMedia from "@/components/designs/CrossMedia";

// ONE dynamic route for every page, including the home page:
//   /        → empty slug → the page chosen in Site Settings (Home page)
//   /about   → ["about"]  → getPage("about")
// More specific routes (/blog, /contact, /designs, /studio) take precedence.

export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  const pages = slugs
    .map((s) => s.replace(/^\/+/, "")) // strip leading slash ("/about" → "about")
    .filter((s) => s && s !== "home") // drop empty + the home page (it's at "/")
    .map((s) => ({ slug: s.split("/") }));
  return [{ slug: [] }, ...pages]; // home rendered at "/"
}

async function resolvePage(slug?: string[]) {
  const path = slug?.join("/") ?? "";
  return path ? getPage(path) : getHomePage();
}

export async function generateMetadata(
  props: PageProps<"/[[...slug]]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const page = await resolvePage(slug);
  return { title: page?.title ?? "Page" };
}

export default async function Page(props: PageProps<"/[[...slug]]">) {
  const { slug } = await props.params;
  const path = slug?.join("/") ?? "";
  const isHome = path === "";
  const page = await resolvePage(slug);

  // Home: render any CMS sections, then the static CrossMedia component.
  if (isHome) {
    return (
      <>
        {page?.sections?.length ? (
          <SectionRenderer sections={page.sections} />
        ) : null}
        <CrossMedia />
      </>
    );
  }

  if (!page) notFound();

  if (!page.sections?.length) {
    return (
      <EmptyState
        title="Nothing here yet"
        message="This page has no sections. Add some in the Studio and publish."
      />
    );
  }

  return <SectionRenderer sections={page.sections} />;
}
