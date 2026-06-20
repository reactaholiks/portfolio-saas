import { pageType } from "./pageType";
import { settingsType } from "./settingsType";
import { heroSection } from "./sections/heroSection";
import { featureSection } from "./sections/featureSection";
import { banner } from "./sections/banner";
import { cardNudge } from "./sections/cardNudge";
import { featureGrid } from "./sections/featureGrid";
import { twoColumnGrid } from "./sections/twoColumnGrid";
import { crossMedia } from "./sections/crossMedia";
import { contentOnMedia } from "./sections/contentOnMedia";
import { projectsGrid } from "./sections/projectsGrid";

export const schemaTypes = [
  // Documents
  pageType,
  settingsType,
  // Design sections (objects used inside page.sections)
  heroSection,
  featureSection,
  banner,
  cardNudge,
  featureGrid,
  twoColumnGrid,
  crossMedia,
  contentOnMedia,
  projectsGrid,
];
