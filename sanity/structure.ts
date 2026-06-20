import type { StructureResolver } from "sanity/structure";
import { DocumentIcon, CogIcon } from "@sanity/icons";

// Studio sidebar:
// • Site Settings = singleton (header, footer, chat bot)
// • Pages = a list where you create many pages (Home, About, …)
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType("settings")
            .documentId("settings")
            .title("Site Settings"),
        ),
      S.divider(),
      S.documentTypeListItem("page").title("Pages").icon(DocumentIcon),
    ]);
