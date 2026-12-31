import { fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, expect, test } from "vitest";
import { amazonConfidence, cases } from "../components/Disagreement";
import { publicPaths } from "../lib/content.server";
import ReviewAI from "./reviewai";

beforeEach(() => {
  const Stub = createRoutesStub([{ path: "/lab/reviewai", Component: ReviewAI }]);
  render(<Stub initialEntries={["/lab/reviewai"]} />);
});

test("is a public page", () => {
  expect(publicPaths()).toContain("/lab/reviewai");
});

test("each choice shows its own outcome", () => {
  for (const { says, verdict, score, why } of cases) {
    fireEvent.click(screen.getByRole("button", { name: says }));
    const outcome = screen.getByRole("status");
    expect(outcome).toHaveTextContent(verdict);
    expect(outcome).toHaveTextContent(score);
    expect(outcome).toHaveTextContent(why);
    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
  }
});

test("confidence moves the way ReviewAI's rules say", () => {
  const range = (says: string) => {
    const { low, high } = cases.find((item) => item.says === says)!;
    return [low, high];
  };
  expect(range("They disagree")).toEqual([0, amazonConfidence - 10]);
  expect(range("They agree")).toEqual([amazonConfidence + 5, 100]);
  expect(range("Nobody mentions it")).toEqual([amazonConfidence, amazonConfidence]);
  expect(range("The search fails")).toEqual([amazonConfidence, amazonConfidence]);
});

test("says what needs a paid plan", () => {
  expect(screen.getByText(/part of the paid plans/)).toBeInTheDocument();
});
