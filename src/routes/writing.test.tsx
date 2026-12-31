import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import Writing, { loader } from "./writing";

test("the page labels where each piece was published", async () => {
  const Stub = createRoutesStub([
    { path: "/writing", Component: Writing as never, loader: loader as never },
  ]);
  render(<Stub initialEntries={["/writing"]} />);
  expect(await screen.findAllByText(/^Medium · /)).toHaveLength(6);
  expect(screen.getByText("Tntra · 23 Jan 2023")).toBeInTheDocument();
  expect(screen.getByText("LinkedIn")).toBeInTheDocument();
});
