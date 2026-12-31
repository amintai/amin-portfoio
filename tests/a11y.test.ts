// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import axe from "axe-core";
import { expect, test } from "vitest";
import { publicPaths } from "../src/lib/content.server";

const files = [...publicPaths().map((path) => join(path, "index.html")), "404.html"];

// jsdom doesn't draw anything, so colour contrast is checked in a browser instead.
test.each(files)("%s has no accessibility violations", async (file) => {
  const html = readFileSync(join("build/client", file), "utf8");
  const page = new DOMParser().parseFromString(html, "text/html");
  page.querySelectorAll("script, link[rel=stylesheet]").forEach((el) => el.remove());
  document.documentElement.lang = page.documentElement.lang;
  document.head.innerHTML = page.head.innerHTML;
  document.body.innerHTML = page.body.innerHTML;
  const { violations } = await axe.run(document, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
});
