"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schema";
import { projectId, dataset } from "./sanity/env";
import { importTool } from "./sanity/ImportTool";

// Pannello di gestione dei contenuti: struckvision.com/admin
export default defineConfig({
  name: "struckvision", title: "Struck Vision", basePath: "/admin", projectId, dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      title: "Contenuti",
      structure: (S) => S.list().title("Contenuti").items([
        S.documentTypeListItem("project").title("Progetti").child(S.documentTypeList("project").title("Progetti").defaultOrdering([{ field: "ordine", direction: "asc" }])),
        S.documentTypeListItem("service").title("Servizi").child(S.documentTypeList("service").title("Servizi").defaultOrdering([{ field: "ordine", direction: "asc" }])),
        S.divider(),
        S.listItem().title("Chi siamo").id("about").child(S.document().schemaType("about").documentId("about")),
        S.listItem().title("Community").id("community").child(S.document().schemaType("community").documentId("community")),
      ]),
    }),
    importTool(),
  ],
});
