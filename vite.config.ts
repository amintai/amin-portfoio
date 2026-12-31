import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder as Create React App, so hosting settings keep working.
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
