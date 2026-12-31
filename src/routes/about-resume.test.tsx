import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { roles } from "../content/experience";
import About from "./about";
import { ResumeAccess } from "./resume";

test("about lists roles, education and awards", () => {
  const Stub = createRoutesStub([{ path: "/about", Component: About }]);
  render(<Stub initialEntries={["/about"]} />);
  for (const text of [
    "Tntra · Oct 2026 – Present",
    "Tntra · Apr 2025 – Oct 2026",
    "Tntra · Apr 2023 – Apr 2025",
    "Tntra · Aug 2021 – Apr 2023",
  ]) {
    expect(screen.getByText(text)).toBeInTheDocument();
  }
  expect(screen.getByText(/9\.3\/10/)).toBeInTheDocument();
  expect(screen.getByText(/Learner Mindset Award/)).toBeInTheDocument();
});

test("about says what each job was, not only its title", () => {
  const Stub = createRoutesStub([{ path: "/", Component: About }]);
  render(<Stub />);
  for (const { title, description } of roles) {
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    expect(screen.getByText(description)).toBeInTheDocument();
  }
});

test("without an approved PDF, the resume is available by email", () => {
  render(<ResumeAccess pdf={null} />);
  expect(screen.getByRole("link", { name: /email me/i }).getAttribute("href")).toMatch(
    /^mailto:amintai157@gmail\.com/
  );
  expect(screen.queryByRole("link", { name: /pdf/i })).toBeNull();
});

test("with an approved PDF, the resume links to it", () => {
  render(<ResumeAccess pdf="/amin-tai-resume.pdf" />);
  expect(screen.getByRole("link", { name: /pdf/i })).toHaveAttribute("href", "/amin-tai-resume.pdf");
});
