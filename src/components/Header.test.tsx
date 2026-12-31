import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { Header } from "./Header";

const Stub = createRoutesStub([{ path: "*", Component: Header }]);
const marked = () =>
  within(screen.getByRole("navigation", { name: "Main" }))
    .getAllByRole("link")
    .filter((link) => link.querySelector(".nav-marker"))
    .map((link) => link.textContent);

test.each([
  ["/", ["Home"]],
  ["/work", ["Work"]],
  ["/work/environmental-intelligence", ["Work"]],
  ["/nowhere", []],
])("at %s the menu marks %j", (path, expected) => {
  render(<Stub initialEntries={[path]} />);
  expect(marked()).toEqual(expected);
});
