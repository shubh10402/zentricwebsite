import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { DATASET, PROJECT_ID } from "./project";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "default",
  title: "Zentric Blog",
  projectId: PROJECT_ID,
  dataset: DATASET,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Blog")
          .items([
            S.documentTypeListItem("post").title("Posts"),
            S.documentTypeListItem("category").title("Categories"),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
