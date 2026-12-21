import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "sound-extract",
    compatibilityDate: "2025-09-01",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
