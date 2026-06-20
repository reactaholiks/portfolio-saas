/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ComponentType } from "react";
import Banner from "./designs/Banner";
import FeatureSection from "./designs/FeatureSection";
import FeatureGrid from "./designs/FeatureGrid";
import TwoColumnGrid from "./designs/TwoColumnGrid";
import CrossMedia from "./designs/CrossMedia";
import ContentOnMedia from "./designs/ContentOnMedia";
import ProjectsGrid from "./designs/ProjectsGrid";

// Pure mapping: variant ↔ component (+ labels for the catalog).
// `variant` MUST equal the Sanity section _type — that's how SectionRenderer
// matches a CMS section to its component. No static/sample data here; all real
// content comes from Sanity.
export type DesignEntry = {
  variant: string; // matches Sanity section _type
  title: string;
  description: string;
  Component: ComponentType<any>;
};

export const designs: DesignEntry[] = [
  {
    variant: "banner",
    title: "Banner",
    description: "Hero banner with name, description, image and two buttons.",
    Component: Banner,
  },
  {
    variant: "featureSection",
    title: "Feature Section",
    description: "Media on one side, content on the other (toggle).",
    Component: FeatureSection,
  },
  {
    variant: "featureGrid",
    title: "Feature Grid",
    description: "A heading with a responsive grid of feature cards.",
    Component: FeatureGrid,
  },
  {
    variant: "twoColumnGrid",
    title: "Two Column Grid",
    description: "A 2×2 grid of media cards, each with a title and points.",
    Component: TwoColumnGrid,
  },
  {
    variant: "crossMedia",
    title: "Cross Media",
    description: "Heading + content with a slanted 'cross' image.",
    Component: CrossMedia,
  },
  {
    variant: "contentOnMedia",
    title: "Content on Media",
    description: "Media with a dark content card (title + points) overlapping it.",
    Component: ContentOnMedia,
  },
  {
    variant: "projectsGrid",
    title: "Projects Grid",
    description: "Header + a grid of content-on-media cards.",
    Component: ProjectsGrid,
  },
];
