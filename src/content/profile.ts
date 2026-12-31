/** The only place the site's address appears. Change it here when the main domain is chosen. */
export const SITE_URL = "https://amin-portfoio.vercel.app";

export type Link = { label: string; href: string };

export const profile: {
  name: string;
  title: string;
  employer: string;
  location: string;
  headline: string;
  summary: string;
  email: string;
  links: Link[];
  /** Path of the public PDF in /public, or null until a public version is approved. */
  resumePdf: string | null;
} = {
  name: "Amin Tai",
  title: "Principal Software Engineer",
  employer: "Tntra",
  location: "Vadodara, Gujarat, India",
  headline: "Build what matters. Keep complexity intentional.",
  summary:
    "I build software, design systems, and help teams make better engineering decisions.",
  email: "amintai157@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/amintai/" },
    { label: "GitHub", href: "https://github.com/amintai" },
    { label: "X", href: "https://x.com/aminnnn_09" },
    { label: "Medium", href: "https://amintai.medium.com/" },
  ],
  resumePdf: null,
};
