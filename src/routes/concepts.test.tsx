import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { concepts, heroConcepts } from "../content/concepts";
import { publicPaths } from "../lib/content.server";
import Concepts from "./concepts";

const observers: ((onScreen: boolean) => void)[] = [];

const show = async (published: string[]) => {
  const Stub = createRoutesStub([
    { path: "/", Component: Concepts as never, loader: () => ({ published }), HydrateFallback: () => null },
  ]);
  render(<Stub />);
  await screen.findByRole("heading", { level: 1, name: "Concepts" });
};

beforeEach(() => {
  observers.length = 0;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        observers.push((isIntersecting) => act(() => callback([{ isIntersecting }])));
      }
      observe() {}
      disconnect() {}
    }
  );
});
afterEach(() => vi.unstubAllGlobals());

test("explains every concept and links to it from the index", async () => {
  await show([]);
  const index = within(screen.getByRole("navigation", { name: "Concepts on this page" }));
  for (const { id, name, comparison, caption, known, situation, problem, fix, cost, description } of concepts) {
    const article = screen.getByRole("article", { name });
    expect(article).toHaveAttribute("id", id);
    for (const text of [comparison, caption, known, situation, problem, fix, cost]) expect(article).toHaveTextContent(text);
    expect(within(article).getByRole("img", { name: description })).toBeInTheDocument();
    expect(index.getByRole("link", { name })).toHaveAttribute("href", `#${id}`);
  }
});

test("links to a case study only when it is published", async () => {
  await show(["/work/geospatial-processing"]);
  const links = screen.getAllByRole("link", { name: "Read the case study" });
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) expect(link).toHaveAttribute("href", "/work/geospatial-processing");
});

test("a drawing waits until it is reached, plays once, and can be played again", async () => {
  await show([]);
  const figure = screen.getAllByRole("figure")[1];
  const drawing = () => within(figure).getByRole("img");
  observers[1](false);
  expect(figure).toHaveAttribute("data-still");
  const waiting = drawing();
  observers[1](true);
  expect(figure).not.toHaveAttribute("data-still");
  const playing = drawing();
  expect(playing).not.toBe(waiting);
  observers[1](false);
  observers[1](true);
  expect(drawing()).toBe(playing);
  fireEvent.click(within(figure).getByRole("button", { name: /^Play again/ }));
  expect(drawing()).not.toBe(playing);
});

test("ids are unique, internal links are real pages, and the hero has five", () => {
  expect(new Set(concepts.map(({ id }) => id)).size).toBe(16);
  expect(heroConcepts.map((c) => c?.id)).toHaveLength(5);
  for (const { link } of concepts) if (link?.to.startsWith("/")) expect(publicPaths()).toContain(link.to);
});
