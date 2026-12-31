import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, expect, test, vi } from "vitest";
import { roles } from "../content/experience";
import { readEntries } from "../lib/content.server";
import Home, { loader } from "./home";

const Stub = createRoutesStub([{ path: "/", Component: Home as never, loader: loader as never }]);
vi.mock("../lib/content.server", async (original) => {
  const real = await original<typeof import("../lib/content.server")>();
  return { ...real, readEntries: vi.fn(real.readEntries) };
});
afterEach(() => void vi.mocked(readEntries).mockReset());
const drawing = () => screen.getByRole("img", { name: /Three jobs/ });
const section = (name: string) => screen.getByRole("region", { name });

test("introduces Amin, then guides to deeper pages in order", async () => {
  render(<Stub />);
  expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
    "Build what matters. Keep complexity intentional."
  );
  expect(screen.getByText("Principal Software Engineer at Tntra")).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
    "Selected work",
    "What I focus on",
    "About me",
    "Experience",
    "Recent writing",
    "From the lab",
    "Contact",
  ]);
});

test("stays short", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  expect(within(section("Selected work")).getAllByRole("heading", { level: 3 })).toHaveLength(2);
  expect(within(section("Recent writing")).getAllByRole("heading", { level: 3 })).toHaveLength(3);
  expect(within(section("From the lab")).getAllByRole("heading", { level: 3 })).toHaveLength(3);
});

test("selected work links to published case studies, and so does the drawing", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  expect(within(section("Selected work")).getAllByRole("link", { name: /geospatial data|already in use/ })).toHaveLength(2);
  expect(screen.getByRole("link", { name: "Where I've used this" }))
    .toHaveAttribute("href", "/work/geospatial-processing");
});

test("with no published case study, selected work shows other work and nothing links to a missing page", async () => {
  vi.mocked(readEntries).mockReturnValue([]);
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  const titles = within(section("Selected work")).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(titles).toEqual(["Video platform", "Business estimation platform"]);
  expect(screen.queryByRole("link", { name: "Where I've used this" })).toBeNull();
  for (const link of screen.getAllByRole("link")) expect(link.getAttribute("href")).not.toMatch(/^\/work\//);
});

test("contact offers email", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  expect(within(section("Contact")).getByRole("link", { name: "amintai157@gmail.com" }))
    .toHaveAttribute("href", "mailto:amintai157@gmail.com");
});

test("shows how a stalled job is handled, in words as well as the drawing", async () => {
  render(<Stub />);
  const figure = await screen.findByRole("figure");
  expect(within(figure).getByRole("img", { name: /Request, Queue, Processing and Complete/ })).toBeInTheDocument();
  expect(figure).toHaveTextContent(/stalls goes back to the queue/);
});

test("replay starts the drawing again", async () => {
  render(<Stub />);
  const button = await screen.findByRole("button", { name: "Play again" });
  const before = drawing();
  fireEvent.click(button);
  expect(drawing()).not.toBe(before);
});

test("says what each job was, not only its title", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  for (const { title, description } of roles) {
    expect(within(section("Experience")).getByRole("heading", { name: title })).toBeInTheDocument();
    expect(within(section("Experience")).getByText(description)).toBeInTheDocument();
  }
});

test("the contact section links to the work-with-me page", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  expect(within(section("Contact")).getByRole("link", { name: /work with me/i }))
    .toHaveAttribute("href", "/work-with-me");
});

test("the contact section does not suggest availability that is not confirmed", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  expect(section("Contact")).not.toHaveTextContent(/role or a project/i);
});
