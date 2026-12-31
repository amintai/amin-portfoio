import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { HeroStories } from "./HeroStories";
import { heroConcepts as stories } from "../content/concepts";

let scrollTo: (onScreen: boolean) => void;

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        scrollTo = (isIntersecting) => act(() => callback([{ isIntersecting }]));
      }
      observe() {}
      disconnect() {}
    }
  );
  const Stub = createRoutesStub([{ path: "/", Component: () => <HeroStories /> }]);
  render(<Stub />);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const figure = () => screen.getByRole("figure");
const drawing = () => screen.getByRole("img");
const showing = () => stories.findIndex(({ description }) => drawing().getAttribute("aria-label") === description);
const still = () => figure().hasAttribute("data-still");
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
/** React listens for whichever of these names the browser supports, and in jsdom that is the older one. */
const endAnimation = (el: Element) => {
  for (const name of ["animationend", "webkitAnimationEnd"]) fireEvent(el, new Event(name, { bubbles: true }));
};
const fill = () => endAnimation(figure().querySelector(".story-bar")!);

test("plays every story in order, rests on the last, and can play them all again", () => {
  for (let i = 0; i < stories.length; i++) {
    expect(showing()).toBe(i);
    expect(screen.getByRole("button", { name: stories[i].name })).toHaveAttribute("aria-current", "true");
    fill();
  }
  expect(showing()).toBe(stories.length - 1);
  press("Play all again");
  expect(showing()).toBe(0);
  fill();
  expect(showing()).toBe(1);
});

test("picking a story ends the run, and that story can be replayed", () => {
  press(stories[3].name);
  expect(showing()).toBe(3);
  fill();
  expect(showing()).toBe(3);
  const before = drawing();
  press("Play again");
  expect(showing()).toBe(3);
  expect(drawing()).not.toBe(before);
});

test("picking the story already showing replays it", () => {
  const before = drawing();
  press(stories[0].name);
  expect(showing()).toBe(0);
  expect(drawing()).not.toBe(before);
});

test("pausing keeps the place", () => {
  const before = drawing();
  press("Pause");
  expect(still()).toBe(true);
  press("Resume");
  expect(still()).toBe(false);
  expect(drawing()).toBe(before);
});

test("picking a story while paused plays it", () => {
  press("Pause");
  press(stories[2].name);
  expect(still()).toBe(false);
  expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
});

test("waits off screen, and stays paused if the visitor paused it", () => {
  scrollTo(true);
  const before = drawing();
  scrollTo(false);
  expect(still()).toBe(true);
  scrollTo(true);
  expect(still()).toBe(false);
  expect(drawing()).toBe(before);
  press("Pause");
  scrollTo(false);
  scrollTo(true);
  expect(still()).toBe(true);
});

test("starts from the beginning when it is first scrolled into view", () => {
  scrollTo(false);
  const before = drawing();
  scrollTo(true);
  expect(showing()).toBe(0);
  expect(drawing()).not.toBe(before);
});

test("waits while the browser tab is hidden", () => {
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  fireEvent(document, new Event("visibilitychange"));
  expect(still()).toBe(true);
  hidden.mockReturnValue(false);
  fireEvent(document, new Event("visibilitychange"));
  expect(still()).toBe(false);
});

test("movement inside a drawing doesn't move the run on", () => {
  endAnimation(drawing().querySelector("circle")!);
  expect(showing()).toBe(0);
});

test("announces only what the visitor chose", () => {
  fill();
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  press(stories[4].name);
  expect(screen.getByRole("status")).toHaveTextContent(stories[4].name);
});

test("each story links to its explanation", () => {
  for (const { id, name } of stories) {
    press(name);
    expect(screen.getByRole("link", { name: "How this works" })).toHaveAttribute("href", `/concepts#${id}`);
  }
});
