import { fireEvent, render } from "@testing-library/react";
import { expect, test } from "vitest";
import { readEntries } from "../lib/content.server";
import { Prose } from "./Prose";

const { html } = readEntries("work").find(({ slug }) => slug === "geospatial-processing")!;

test("lights the parts of the drawing that the step being read is about", () => {
  const { container } = render(<Prose html={html} />);
  const steps = [...container.querySelectorAll<HTMLElement>("[data-step]")];
  expect(steps.length).toBeGreaterThan(3);
  const on = [...container.querySelectorAll<SVGElement>("[data-on]")].flatMap((el) => el.dataset.on!.split(" "));
  // Every step has something to light, and every shape names a real step.
  expect(new Set(on)).toEqual(new Set(steps.map((step) => step.dataset.step)));

  steps.forEach((_, reading) => {
    steps.forEach((step, i) => {
      step.getBoundingClientRect = () => ({ top: i <= reading ? 0 : 5000 }) as DOMRect;
    });
    fireEvent.scroll(window);
    expect(steps.map((step) => step.classList.contains("reading-now"))).toEqual(steps.map((_, i) => i === reading));
    for (const shape of container.querySelectorAll<SVGElement>("[data-on]")) {
      expect(shape.classList.contains("lit")).toBe(shape.dataset.on!.split(" ").includes(steps[reading].dataset.step!));
    }
  });
});

test("ordinary text is left alone", () => {
  const { container } = render(<Prose html="<p>Hello</p>" />);
  expect(container.querySelector(".prose")!.innerHTML).toBe("<p>Hello</p>");
});
