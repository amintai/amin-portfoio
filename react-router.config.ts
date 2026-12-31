import type { Config } from "@react-router/dev/config";
import { publicPaths } from "./src/lib/content.server";

export default {
  appDirectory: "src",
  // No server at runtime: every page is written out as HTML when the site is built.
  ssr: false,
  prerender: () => [...publicPaths(), "/sitemap.xml", "/llms.txt"],
} satisfies Config;
