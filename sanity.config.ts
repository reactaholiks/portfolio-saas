import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

// Studio config — mounted at /studio (embedded) via app/studio/[[...tool]]/page.tsx
export default defineConfig({
  basePath: "/studio",
  name: "adrian_cole_portfolio",
  title: "Adrian Cole — Portfolio CMS",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }), // GROQ playground
  ],
});
