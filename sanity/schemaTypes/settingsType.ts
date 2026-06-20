import { defineType, defineField, defineArrayMember } from "sanity";
import { CogIcon } from "@sanity/icons";

// Reusable nav link: { label, href }
const navLink = defineArrayMember({
  type: "object",
  fields: [
    defineField({ name: "label", type: "string" }),
    defineField({ name: "href", type: "string" }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

// Site Settings = singleton holding shared Header + Footer content.
export const settingsType = defineType({
  name: "settings",
  title: "Site Settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "homePage",
      title: "Home page (shown at /)",
      description: "Pick which page renders at the site root.",
      type: "reference",
      to: [{ type: "page" }],
    }),
    defineField({
      name: "header",
      title: "Header",
      type: "object",
      fields: [
        defineField({ name: "logoText", title: "Logo text", type: "string" }),
        defineField({
          name: "navLinks",
          title: "Navigation links",
          type: "array",
          of: [navLink],
        }),
        defineField({ name: "ctaLabel", title: "CTA label", type: "string" }),
        defineField({ name: "ctaHref", title: "CTA link", type: "string" }),
      ],
    }),
    defineField({
      name: "footer",
      title: "Footer",
      type: "object",
      fields: [
        defineField({ name: "tagline", type: "text", rows: 2 }),
        defineField({
          name: "socials",
          title: "Social links",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "label", type: "string" }),
                defineField({ name: "url", type: "url" }),
              ],
              preview: { select: { title: "label", subtitle: "url" } },
            }),
          ],
        }),
        defineField({ name: "copyright", type: "string" }),
      ],
    }),
    defineField({
      name: "chat",
      title: "Chat bot",
      type: "object",
      fields: [
        defineField({
          name: "enabled",
          title: "Enable chat bot",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "greeting",
          title: "Greeting message",
          type: "text",
          rows: 2,
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});
