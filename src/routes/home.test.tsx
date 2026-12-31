import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import Home, { loader } from "./home";

const Stub = createRoutesStub([{ path: "/", Component: Home as never, loader: loader as never }]);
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
    "Recent writing",
    "From the lab",
    "Journey",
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

test("contact offers email", async () => {
  render(<Stub />);
  await screen.findByRole("heading", { level: 1 });
  expect(within(section("Contact")).getByRole("link", { name: "amintai157@gmail.com" }))
    .toHaveAttribute("href", "mailto:amintai157@gmail.com");
});
