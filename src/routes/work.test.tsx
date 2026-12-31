import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, expect, test, vi } from "vitest";
import { shorterWork } from "../content/shorter-work";
import { readEntries } from "../lib/content.server";
import Work, { loader as workLoader } from "./work";
import WorkEntry, { loader as entryLoader } from "./work-entry";

const Stub = createRoutesStub([
  { path: "/work", Component: Work as never, loader: workLoader as never },
  { path: "/work/:slug", Component: WorkEntry as never, loader: entryLoader as never },
]);

vi.mock("../lib/content.server", async (original) => {
  const real = await original<typeof import("../lib/content.server")>();
  return { ...real, readEntries: vi.fn(real.readEntries) };
});
afterEach(() => void vi.mocked(readEntries).mockReset());

test("with no published case study, work still lists the rest and promises no case studies", async () => {
  vi.mocked(readEntries).mockReturnValue([]);
  render(<Stub initialEntries={["/work"]} />);
  expect(await screen.findAllByRole("listitem")).toHaveLength(shorterWork.length);
  expect(screen.queryByText(/case stud/i)).toBeNull();
});

test("work links to both case studies", async () => {
  render(<Stub initialEntries={["/work"]} />);
  expect(await screen.findByRole("link", { name: "Processing geospatial data within limits" }))
    .toHaveAttribute("href", "/work/geospatial-processing");
  expect(screen.getByRole("link", { name: "Modernizing a system already in use" }))
    .toHaveAttribute("href", "/work/modernizing-a-live-system");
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

test("a case study shows its status", async () => {
  render(<Stub initialEntries={["/work/geospatial-processing"]} />);
  expect(await screen.findAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByText(/Status: Ongoing/)).toBeInTheDocument();
});

test.each(readEntries("work").map(({ slug }) => slug))("%s gives a trade-off and what was learned", async (slug) => {
  render(<Stub initialEntries={[`/work/${slug}`]} />);
  expect(await screen.findByRole("heading", { name: "The main trade-off" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "What I learned" })).toBeInTheDocument();
});

test("an unknown case study is a 404", () => {
  expect(() => entryLoader({ params: { slug: "nope" } } as never)).toThrow(
    expect.objectContaining({ init: expect.objectContaining({ status: 404 }) })
  );
});

test("a case study links to its own sections", async () => {
  const { container } = render(<Stub initialEntries={["/work/geospatial-processing"]} />);
  const links = within(await screen.findByRole("navigation", { name: "On this page" })).getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual(
    screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)
  );
  for (const link of links) {
    expect(container.querySelector((link as HTMLAnchorElement).hash)).not.toBeNull();
  }
});

test("each case study leads to the next, and the last one back to the first", async () => {
  const slugs = readEntries("work").map(({ slug }) => slug);
  for (const [i, slug] of slugs.entries()) {
    const { unmount } = render(<Stub initialEntries={[`/work/${slug}`]} />);
    const next = await screen.findByRole("navigation", { name: "Next case study" });
    expect(within(next).getByRole("link")).toHaveAttribute("href", `/work/${slugs[(i + 1) % slugs.length]}`);
    unmount();
  }
});

test("the section a reader picks stays marked until they scroll themselves", async () => {
  render(<Stub initialEntries={["/work/geospatial-processing"]} />);
  const nav = within(await screen.findByRole("navigation", { name: "On this page" }));
  const current = () => nav.getAllByRole("link").find((link) => link.hasAttribute("aria-current"))?.textContent;

  fireEvent.click(nav.getByRole("link", { name: "Approach" }));
  fireEvent.scroll(window);
  expect(current()).toBe("Approach");

  // jsdom puts every heading at the top of the window, so reading on means the last one.
  fireEvent.wheel(window);
  fireEvent.scroll(window);
  expect(current()).toBe("My part");
});

test.each(readEntries("work").map(({ slug }) => slug))("%s draws its flow and describes it in words", async (slug) => {
  const { container } = render(<Stub initialEntries={[`/work/${slug}`]} />);
  expect(await screen.findByRole("img")).toHaveAccessibleName(/queue/i);
  expect(container.querySelector("pre")).toBeNull();
});
