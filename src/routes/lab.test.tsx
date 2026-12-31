import { render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { labItems } from "../content/lab";
import Lab from "./lab";

test("every item shows an honest status", () => {
  const Stub = createRoutesStub([{ path: "/lab", Component: Lab }]);
  render(<Stub initialEntries={["/lab"]} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(labItems.length);
  for (const item of labItems) {
    const heading = screen.getByRole("heading", { name: item.name });
    expect(within(heading.closest("li")!).getByText(item.status)).toBeInTheDocument();
  }
  expect(screen.getByText(/navbar of the Supabase website/)).toBeInTheDocument();
});
