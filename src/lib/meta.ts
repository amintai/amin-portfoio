import type { MetaDescriptor } from "react-router";
import { profile, SITE_URL } from "../content/profile";

type Page = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
};

/** Everything a page needs in its head: title, description, canonical address and sharing tags. */
export function pageMeta({ title, description, path, type = "website", jsonLd }: Page): MetaDescriptor[] {
  const fullTitle =
    path === "/" ? `${profile.name} | ${profile.title}` : `${title} | ${profile.name}`;
  const url = new URL(path, SITE_URL).href;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: profile.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: new URL("/og.png", SITE_URL).href },
    { property: "og:image:alt", content: `${profile.name}, ${profile.title}. ${profile.headline}` },
    { name: "twitter:card", content: "summary_large_image" },
    ...(jsonLd ? [{ "script:ld+json": jsonLd } as MetaDescriptor] : []),
  ];
}
