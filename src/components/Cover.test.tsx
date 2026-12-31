import { existsSync } from "node:fs";
import { join } from "node:path";
import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { articles } from "../content/articles";
import { labItems } from "../content/lab";
import { readEntries } from "../lib/content.server";
import { Cover } from "./Cover";

const covers = [
  ...articles.map(({ title, cover }) => [title, cover]),
  ...labItems.map(({ name, cover }) => [name, cover]),
  ...readEntries("work").map(({ title, cover }) => [title, cover]),
];

test.each(covers)("%s has a picture", (_, cover) => {
  const { container } = render(<Cover name={cover!} />);
  const picture = container.querySelector("svg, img");
  expect(picture).not.toBeNull();
  const src = picture!.getAttribute("src");
  if (src) {
    expect(existsSync(join("public", src))).toBe(true);
    expect(picture).toHaveAttribute("width");
    expect(picture).toHaveAttribute("height");
  }
});

test("a cover that does not exist is an error, not a blank space", () => {
  expect(() => render(<Cover name="nope" />)).toThrow(/nope/);
});
