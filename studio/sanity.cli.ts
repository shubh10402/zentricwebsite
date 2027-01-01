import { defineCliConfig } from "sanity/cli";
import { DATASET, PROJECT_ID } from "./project";

export default defineCliConfig({
  api: { projectId: PROJECT_ID, dataset: DATASET },
  // The live editor at https://zentric.sanity.studio, so deploys don't ask which one to update.
  deployment: { appId: "zzmo7e1bkhfbvbalr63oqrff" },
});
