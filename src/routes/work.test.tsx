import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, expect, test, vi } from "vitest";
import { shorterWork } from "../content/shorter-work";
import { readEntries } from "../lib/content.server";
import Work, { loader as workLoader } from "./work";
import WorkEntry, { loader as entryLoader } from "./work-entry";

const Stub = createRoutesStub([
  { path: "/work", Component: Work as never, loader: workLoader as never },
  { path: "/work/:slug", Component: WorkEntry as never, loader: entryLoader as never },
]);

// These cover the case study pages whether or not the current ones are published.
vi.stubEnv("SHOW_DRAFTS", "1");
beforeEach(() => void vi.stubEnv("SHOW_DRAFTS", "1"));

test("with no published case study, work still lists the rest and promises no case studies", async () => {
  vi.stubEnv("SHOW_DRAFTS", "");
  render(<Stub initialEntries={["/work"]} />);
  expect(await screen.findAllByRole("listitem")).toHaveLength(shorterWork.length);
  expect(screen.queryByText(/case stud/i)).toBeNull();
});

test("a draft case study is a 404", () => {
  vi.stubEnv("SHOW_DRAFTS", "");
  expect(() => entryLoader({ params: { slug: "environmental-intelligence" } } as never)).toThrow(
    expect.objectContaining({ init: expect.objectContaining({ status: 404 }) })
  );
});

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

test("a case study links to its own sections", async () => {
  const { container } = render(<Stub initialEntries={["/work/environmental-intelligence"]} />);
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
  render(<Stub initialEntries={["/work/environmental-intelligence"]} />);
  const nav = within(await screen.findByRole("navigation", { name: "On this page" }));
  const current = () => nav.getAllByRole("link").find((link) => link.hasAttribute("aria-current"))?.textContent;

  fireEvent.click(nav.getByRole("link", { name: "Approach" }));
  fireEvent.scroll(window);
  expect(current()).toBe("Approach");

  // jsdom puts every heading at the top of the window, so reading on means the last one.
  fireEvent.wheel(window);
  fireEvent.scroll(window);
  expect(current()).toBe("Status");
});

test.each(readEntries("work").map(({ slug }) => slug))("%s draws its flow and describes it in words", async (slug) => {
  const { container } = render(<Stub initialEntries={[`/work/${slug}`]} />);
  expect(await screen.findByRole("img")).toHaveAccessibleName(/queue/i);
  expect(container.querySelector("pre")).toBeNull();
});
