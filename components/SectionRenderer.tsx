import { designs } from "./registry";

// Lookup: section variant (Sanity _type) → React component.
const componentByVariant = Object.fromEntries(
  designs.map((d) => [d.variant, d.Component]),
);

// A section coming from Sanity: has a _type (which design) + _key + its fields.
export type Section = {
  _type: string;
  _key: string;
  [field: string]: unknown;
};

// THE render component. Give it a page's sections array (from Sanity); it renders
// each matching design IN ORDER. Reuse this on every page — each page just
// passes its own sections.
export default function SectionRenderer({
  sections,
}: {
  sections?: Section[];
}) {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((section) => {
        const Component = componentByVariant[section._type];
        // Unknown/unregistered section type → skip safely.
        if (!Component) return null;
        return <Component key={section._key} {...section} />;
      })}
    </>
  );
}
