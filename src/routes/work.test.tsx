import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { shorterWork } from "../content/shorter-work";
import { readEntries } from "../lib/content.server";
import Work, { loader as workLoader } from "./work";
import WorkEntry, { loader as entryLoader } from "./work-entry";

const Stub = createRoutesStub([
  { path: "/work", Component: Work as never, loader: workLoader as never },
  { path: "/work/:slug", Component: WorkEntry as never, loader: entryLoader as never },
]);

test("work links to both case studies", async () => {
  render(<Stub initialEntries={["/work"]} />);
  expect(await screen.findByRole("link", { name: "Environmental Intelligence Platform" }))
    .toHaveAttribute("href", "/work/environmental-intelligence");
  expect(screen.getByRole("link", { name: "Regulatory Intelligence Platform" }))
    .toHaveAttribute("href", "/work/regulatory-intelligence");
});

test("every piece of work states a role and a status", async () => {
  render(<Stub initialEntries={["/work"]} />);
  const items = await screen.findAllByRole("listitem");
  expect(items).toHaveLength(readEntries("work").length + shorterWork.length);
  for (const item of items) {
    expect(within(item).getByText(/^Role: .+/)).toBeInTheDocument();
    expect(within(item).getByText(/^Status: .+/)).toBeInTheDocument();
  }
});

test("a case study shows its status and leaves out sections that have no content", async () => {
  render(<Stub initialEntries={["/work/environmental-intelligence"]} />);
  expect(await screen.findAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByText(/Status: Ongoing/)).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: /trade-offs|lessons/i })).toBeNull();
});

test("an unknown case study is a 404", () => {
  expect(() => entryLoader({ params: { slug: "nope" } } as never)).toThrow(
    expect.objectContaining({ init: expect.objectContaining({ status: 404 }) })
  );
});
