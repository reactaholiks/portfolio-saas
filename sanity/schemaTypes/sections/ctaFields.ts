import { defineField } from "sanity";

// Shared: every section gets a primary + secondary button.
// Spread `...ctaFields` into a section's `fields` array.
export const ctaFields = [
  defineField({ name: "primaryCtaLabel", title: "Primary button label", type: "string" }),
  defineField({ name: "primaryCtaHref", title: "Primary button link", type: "string" }),
  defineField({ name: "secondaryCtaLabel", title: "Secondary button label", type: "string" }),
  defineField({ name: "secondaryCtaHref", title: "Secondary button link", type: "string" }),
];
