import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  use: {
    baseURL: "http://localhost:4321",
    channel: "chrome",
  },
});
