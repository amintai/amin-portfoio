import type { MetaDescriptor } from "react-router";
import { skills } from "../content/experience";
import { profile, SITE_URL } from "../content/profile";

type Page = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
};

/** Tells search engines and AI readers that a page is about Amin, with the same facts each time. */
export function profilePageJsonLd(path: string) {
  const [locality, region] = profile.location.split(", ");
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: new URL(path, SITE_URL).href,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      url: SITE_URL,
      image: new URL(profile.photo.src, SITE_URL).href,
      jobTitle: profile.title,
      worksFor: { "@type": "Organization", name: profile.employer },
      address: { "@type": "PostalAddress", addressLocality: locality, addressRegion: region, addressCountry: "IN" },
      knowsAbout: skills.flatMap(({ items }) => items.split(/, |\. /)),
      sameAs: profile.links.map(({ href }) => href),
    },
  };
}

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
