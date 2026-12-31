import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiAngular, SiCss, SiDocker, SiExpress, SiGithubactions, SiGooglecloud, SiHtml5,
  SiJavascript, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact,
  SiRedis, SiRedux, SiSpringboot, SiSupabase, SiTailwindcss, SiTerraform, SiTypescript,
} from "react-icons/si";

/** Only names with a real logo. Ideas such as "System design" stay as plain words. */
const logos: Record<string, IconType> = {
  Angular: SiAngular,
  AWS: FaAws,
  CSS: SiCss,
  Docker: SiDocker,
  Express: SiExpress,
  "GitHub Actions": SiGithubactions,
  "Google Cloud": SiGooglecloud,
  HTML: SiHtml5,
  Java: FaJava,
  JavaScript: SiJavascript,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  PostgreSQL: SiPostgresql,
  React: SiReact,
  "React Native": SiReact,
  Redis: SiRedis,
  Redux: SiRedux,
  "Spring Boot": SiSpringboot,
  Supabase: SiSupabase,
  "Tailwind CSS": SiTailwindcss,
  Terraform: SiTerraform,
  TypeScript: SiTypescript,
};

// Longest first, so "Tailwind CSS" wins over "CSS" and "React Native" over "React".
const names = Object.keys(logos).sort((a, b) => b.length - a.length);
const pattern = new RegExp(`\\b(${names.map((n) => n.replaceAll(".", "\\.")).join("|")})\\b`);

/** A line of technologies, unchanged apart from a logo before each name that has one. */
export function TechNames({ text }: { text: string }) {
  // Splitting on a captured group puts the matched names at the odd positions.
  return text.split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    const Logo = logos[part];
    return (
      <span className="tech" key={i}>
        <Logo aria-hidden="true" />
        {part}
      </span>
    );
  });
}
