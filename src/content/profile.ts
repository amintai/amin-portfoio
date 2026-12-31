/** The site's address. If it changes, update public/robots.txt as well. */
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
  /** A square portrait in /public, shown as a circle. */
  photo: { src: string; alt: string };
  links: Link[];
  /** Path of the public PDF in /public, or null to offer it by email instead. */
  resumePdf: string | null;
  /** Kinds of work to name, such as "consulting". Empty until confirmed, which hides the question. */
  workTypes: string[];
  /** A sentence on remote, hybrid or relocation, or null until confirmed. */
  workPreference: string | null;
} = {
  name: "Amin Tai",
  title: "Principal Software Engineer",
  employer: "Tntra",
  location: "Vadodara, Gujarat, India",
  headline: "Build what matters. Keep complexity intentional.",
  summary:
    "I design systems that keep working when something fails, and I still write the code.",
  email: "amintai157@gmail.com",
  photo: { src: "/images/amin-tai.webp", alt: "Amin Tai, smiling, in sunglasses and a dark jacket" },
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/amintai/" },
    { label: "GitHub", href: "https://github.com/amintai" },
    { label: "X", href: "https://x.com/aminnnn_09" },
    { label: "Medium", href: "https://amintai.medium.com/" },
  ],
  resumePdf: "/amin-tai-resume.pdf",
  workTypes: [],
  workPreference: null,
};
