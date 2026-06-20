import { defineCliConfig } from "sanity/cli";

// Lets you run Sanity CLI commands against this project, e.g.:
//   npx sanity schema deploy   (upload schema so MCP/content tools see it)
//   npx sanity cors add <url>  (allow your deployed domain)
//   npx sanity typegen generate
export default defineCliConfig({
  api: {
    projectId: "nuguwoym",
    dataset: "production",
  },
  autoUpdates: true,
});
