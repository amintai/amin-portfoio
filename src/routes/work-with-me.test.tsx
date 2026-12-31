import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { answers } from "../content/answers";
import { skills } from "../content/experience";
import { profile } from "../content/profile";
import WorkWithMe from "./work-with-me";

const Stub = createRoutesStub([{ path: "/work-with-me", Component: WorkWithMe }]);
const show = () => render(<Stub initialEntries={["/work-with-me"]} />);
const questions = (p: typeof profile) => answers(p).map((a) => a.question);

test("leaves out questions with no confirmed answer", () => {
  const q = questions({ ...profile, workTypes: [], workPreference: null });
  expect(q).not.toContain("What kind of work are you open to?");
  expect(q).toContain("Where are you based?");
});

test("answers confirmed questions", () => {
  const p = { ...profile, workTypes: ["consulting", "contract work"], workPreference: "Open to remote work." };
  expect(questions(p)).toContain("Where are you based, and do you work remotely?");
  expect(answers(p).find((a) => a.question === "What kind of work are you open to?")?.answer).toContain(
    "consulting and contract work"
  );
  expect(answers(p).map((a) => a.answer).join(" ")).toContain("Open to remote work.");
});

test("shows title, location, skills, email and profile links", () => {
  show();
  const text = document.body.textContent;
  expect(text).toContain(`${profile.title} at ${profile.employer}`);
  expect(text).toContain(profile.location);
  for (const { items } of skills) expect(text).toContain(items);
  expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
  for (const { label, href } of profile.links) {
    expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", href);
  }
});

test("shows each answer as an h2 followed by visible text", () => {
  show();
  const headings = screen.getAllByRole("heading", { level: 2 });
  expect(headings.map((h) => h.textContent)).toEqual(questions(profile));
  headings.forEach((h, i) => expect(h.nextElementSibling).toHaveTextContent(answers(profile)[i].answer));
});

test("never says looking for a job", () => {
  show();
  expect(document.body.textContent).not.toMatch(/looking for a job/i);
});

test("names each earlier product as a thing you can build", () => {
  const built = answers(profile).find((a) => a.question === "What have you built?")?.answer;
  expect(built).toContain("a pharmaceutical e-commerce storefront");
});

test("every answer says whose it is", () => {
  for (const { question, answer } of answers(profile)) {
    expect(answer, question).toMatch(/\b(I|I'm|my)\b|Amin/);
  }
});

test("Java and Spring Boot are only claimed for architecture and team delivery", () => {
  const all = answers(profile).map((a) => a.answer).join(" ");
  expect(all).toContain("Java and Spring Boot for architecture and team delivery");
  expect(all.match(/Spring Boot/g)).toHaveLength(1);
});
