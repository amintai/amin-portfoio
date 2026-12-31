import { expect, test } from "vitest";
import { SITE_URL } from "../content/profile";
import { pageMeta, profilePageJsonLd } from "./meta";

const tags = pageMeta({ title: "Work", description: "What I do", path: "/work" });

test("titles name the page and the person", () => {
  expect(tags).toContainEqual({ title: "Work | Amin Tai" });
});

test("the home page title states the role", () => {
  expect(pageMeta({ title: "Home", description: "x", path: "/" })).toContainEqual({
    title: "Amin Tai | Principal Software Engineer",
  });
});

test("canonical, sharing URL and image are absolute", () => {
  expect(tags).toContainEqual({ tagName: "link", rel: "canonical", href: `${SITE_URL}/work` });
  expect(tags).toContainEqual({ property: "og:url", content: `${SITE_URL}/work` });
  expect(tags).toContainEqual({ property: "og:image", content: `${SITE_URL}/og.png` });
  expect(tags).toContainEqual({ property: "og:title", content: "Work | Amin Tai" });
  expect(tags).toContainEqual({ name: "description", content: "What I do" });
});

test("structured data is included only when given", () => {
  expect(JSON.stringify(tags)).not.toContain("ld+json");
  expect(pageMeta({ title: "A", description: "b", path: "/a", jsonLd: { "@type": "Person" } }))
    .toContainEqual({ "script:ld+json": { "@type": "Person" } });
});

test("profile pages on different addresses describe the same person", () => {
  const home = profilePageJsonLd("/");
  const about = profilePageJsonLd("/about");
  expect(about.url).toBe(`${SITE_URL}/about`);
  expect(about.mainEntity).toEqual(home.mainEntity);
});
