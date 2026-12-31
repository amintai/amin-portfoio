import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { articles } from "../content/articles";
import Writing, { loader } from "./writing";

test("the page labels where each piece was published", async () => {
  const Stub = createRoutesStub([
    { path: "/writing", Component: Writing as never, loader: loader as never },
  ]);
  render(<Stub initialEntries={["/writing"]} />);
  expect(await screen.findAllByText(/^Medium · /)).toHaveLength(
    articles.filter(({ source }) => source === "Medium").length
  );
  expect(screen.getByText("Tntra · 23 Jan 2023")).toBeInTheDocument();
  expect(screen.getByText("LinkedIn · 4 Jun 2024")).toBeInTheDocument();
});
