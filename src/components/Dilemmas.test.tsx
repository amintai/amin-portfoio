import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, expect, test } from "vitest";
import { dilemmas } from "../content/dilemmas";
import { publicPaths } from "../lib/content.server";
import { Dilemmas } from "./Dilemmas";

beforeEach(() => {
  const Stub = createRoutesStub([{ path: "/", Component: () => <Dilemmas published={[dilemmas[1].href]} /> }]);
  render(<Stub />);
});

const answers = () => screen.getAllByRole("status");
const pick = (i: number, option: string) =>
  fireEvent.click(within(screen.getAllByRole("group")[i]).getByRole("button", { name: new RegExp(option) }));

test("every choice is one of the options, and every link leads to a page", () => {
  for (const { options, choice, href } of dilemmas) {
    expect(options).toContain(choice);
    expect(publicPaths()).toContain(href);
  }
});

test("keeps Amin's answer hidden until the visitor picks", () => {
  answers().forEach((answer) => expect(answer).toBeEmptyDOMElement());
  expect(screen.queryByText("My choice")).not.toBeInTheDocument();
});

test("a different answer shows Amin's choice and its cost, for that question only", () => {
  const { options, choice, reason, cost } = dilemmas[1];
  pick(1, options.find((option) => option !== choice)!);
  expect(answers()[1]).toHaveTextContent(`I'd choose “${choice}”.`);
  expect(answers()[1]).toHaveTextContent(reason);
  expect(answers()[1]).toHaveTextContent(cost);
  expect(within(answers()[1]).getByRole("link")).toHaveAttribute("href", dilemmas[1].href);
  expect(answers()[0]).toBeEmptyDOMElement();
  expect(screen.getByRole("button", { name: new RegExp(choice) })).toHaveTextContent("My choice");
});

test("the same answer says so, and visitors can change their mind", () => {
  const { options, choice } = dilemmas[0];
  pick(0, options[0]);
  pick(0, choice);
  expect(answers()[0]).toHaveTextContent("I'd do the same.");
  expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
});

test("leaves out the link when the case study isn't published", () => {
  pick(2, dilemmas[2].choice);
  expect(within(answers()[2]).queryByRole("link")).toBeNull();
});
