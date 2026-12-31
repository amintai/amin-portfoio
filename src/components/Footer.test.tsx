import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { nav } from "../content/nav";
import { profile } from "../content/profile";
import { Footer } from "./Footer";

const Stub = createRoutesStub([{ path: "/", Component: Footer }]);

test("links to every page", () => {
  render(<Stub />);
  const pages = within(screen.getByRole("navigation", { name: "Footer" }));
  for (const { label, to } of nav) {
    expect(pages.getByRole("link", { name: label })).toHaveAttribute("href", to);
  }
});

test("shows email and each profile as a named icon", () => {
  render(<Stub />);
  for (const { label, href } of [{ label: "Email", href: `mailto:${profile.email}` }, ...profile.links]) {
    const link = screen.getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", href);
    expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(link.textContent).toBe("");
  }
});
