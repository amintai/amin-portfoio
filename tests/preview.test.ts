import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, expect, test } from "vitest";
import { createPreview } from "../scripts/preview.mjs";

const server = createPreview();
let base = "";
beforeAll(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => void server.close());

const get = (path: string) => fetch(base + path, { redirect: "manual" });

test("serves a page's own HTML without a trailing slash", async () => {
  const res = await get("/work");
  expect(res.status).toBe(200);
  expect(await res.text()).toContain("<title>Work | Amin Tai</title>");
});

test("answers unknown addresses with the 404 page", async () => {
  const res = await get("/no-such-page");
  expect(res.status).toBe(404);
  expect(await res.text()).toContain("nothing at this address");
});

test("redirects old addresses", async () => {
  const res = await get("/project");
  expect(res.status).toBe(308);
  expect(res.headers.get("location")).toBe("/work");
});

test.each([
  ["/work/", "/work"],
  ["/project/", "/project"],
  ["/blogs/", "/blogs"],
])("redirects %s to the address without the slash", async (path, target) => {
  const res = await get(path);
  expect(res.status).toBe(308);
  expect(res.headers.get("location")).toBe(target);
});

test("an old link ending in a slash reaches its new page", async () => {
  const res = await fetch(`${base}/project/`);
  expect(res.status).toBe(200);
  expect(new URL(res.url).pathname).toBe("/work");
});

test("the home page is not redirected", async () => {
  expect((await get("/")).status).toBe(200);
});

test.each([
  ["/favicon.svg", "image/svg+xml"],
  ["/images/reviewai.webp", "image/webp"],
])("serves %s as %s", async (path, type) => {
  const res = await get(path);
  expect(res.status).toBe(200);
  expect(res.headers.get("content-type")).toBe(type);
});

test("does not serve files outside the site", async () => {
  expect((await get("/..%2f..%2fpackage.json")).status).toBe(404);
});
