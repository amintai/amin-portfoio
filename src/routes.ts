import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { readEntries } from "./lib/content.server";

export default [
  index("routes/home.tsx"),
  route("work", "routes/work.tsx"),
  // The build rejects a page that has nothing to render, so these wait for the first published entry.
  ...(readEntries("work").length > 0 ? [route("work/:slug", "routes/work-entry.tsx")] : []),
  route("writing", "routes/writing.tsx"),
  ...(readEntries("writing").length > 0 ? [route("writing/:slug", "routes/writing-entry.tsx")] : []),
  route("concepts", "routes/concepts.tsx"),
  route("lab", "routes/lab.tsx"),
  route("lab/reviewai", "routes/reviewai.tsx"),
  route("about", "routes/about.tsx"),
  route("resume", "routes/resume.tsx"),
  route("work-with-me", "routes/work-with-me.tsx"),
  route("llms.txt", "routes/llms.ts"),
  route("sitemap.xml", "routes/sitemap.ts"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
