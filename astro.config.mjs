import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

// Static output. The React app renders on the server (first-visit screen) and
// hydrates in the browser as one island at "/".
export default defineConfig({
  site: "https://promptly-alfindigital.pages.dev",
  output: "static",
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    resolve: { alias: { "@": path.join(root, "src") } },
  },
});
