import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, expect, test, vi } from "vitest";
import { concepts, heroConcepts } from "../content/concepts";
import { ConceptRow } from "./ConceptRow";

const Stub = createRoutesStub([{ path: "/", Component: ConceptRow }]);
beforeEach(() => void render(<Stub />));

test("links every concept to its explanation, with the hero's five last", () => {
  const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect([...hrefs].sort()).toEqual(concepts.map(({ id }) => `/concepts#${id}`).sort());
  const first = concepts.find(({ id }) => hrefs[0] === `/concepts#${id}`);
  expect(first?.known).toBe("Used at work");
  expect(hrefs.slice(-5)).toEqual(heroConcepts.map(({ id }) => `/concepts#${id}`));
});

test("the buttons move by whole cards and know when they reach an end", () => {
  const list = screen.getByRole("list");
  const size = (el: Element, values: Record<string, number>) => {
    for (const [name, value] of Object.entries(values)) Object.defineProperty(el, name, { value, configurable: true });
  };
  size(list, { clientWidth: 1000, scrollWidth: 4800 });
  size(list.children[1], { offsetLeft: 300 });
  const scrollBy = vi.fn();
  list.scrollBy = scrollBy;
  const previous = screen.getByRole("button", { name: "Previous ideas" });
  const more = screen.getByRole("button", { name: "More ideas" });
  expect(previous).toHaveAttribute("aria-disabled", "true");

  fireEvent.click(more);
  expect(scrollBy).toHaveBeenLastCalledWith({ left: 900 });
  size(list, { scrollLeft: 3800 });
  act(() => void fireEvent.scroll(list));
  expect(more).toHaveAttribute("aria-disabled", "true");
  expect(previous).toHaveAttribute("aria-disabled", "false");
  fireEvent.click(previous);
  expect(scrollBy).toHaveBeenLastCalledWith({ left: -900 });
});
