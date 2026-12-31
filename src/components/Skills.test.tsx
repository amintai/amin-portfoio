import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { skills } from "../content/experience";
import { Skills } from "./Skills";

const withLogos = [
  "TypeScript", "JavaScript", "HTML", "CSS", "Java", "Spring Boot",
  "React", "Next.js", "Angular", "React Native", "Redux", "Tailwind CSS",
  "Node.js", "Express", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase",
  "Google Cloud", "AWS", "Docker", "Terraform", "GitHub Actions",
];

test("puts a logo beside each technology that has one, and nothing else", () => {
  const { container } = render(<Skills />);
  const marked = [...container.querySelectorAll(".tech")];
  expect(marked.map((el) => el.textContent).sort()).toEqual([...withLogos].sort());
  for (const el of marked) {
    expect(el.querySelector("svg"), el.textContent ?? "").toHaveAttribute("aria-hidden", "true");
  }
});

test("leaves the wording exactly as written", () => {
  const { container } = render(<Skills />);
  expect([...container.querySelectorAll("dd")].map((el) => el.textContent)).toEqual(
    skills.map(({ items }) => items)
  );
});
