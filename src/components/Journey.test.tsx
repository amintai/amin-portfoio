import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { roles } from "../content/experience";
import { Journey, steps } from "./Journey";

test("has one step for each role, oldest first, with matching years", () => {
  expect(steps.map(({ year }) => year)).toEqual(roles.map(({ start }) => start.slice(0, 4)).reverse());
});

test("every step reads without its drawing", () => {
  render(<Journey />);
  expect(screen.getAllByRole("listitem")).toHaveLength(steps.length);
  for (const { title, text } of steps) {
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    expect(screen.getByText(text)).toBeInTheDocument();
  }
});
