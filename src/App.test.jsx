import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import App from "./App";

// Canvas-based widgets cannot run in jsdom.
vi.mock("./components/Particle", () => ({ default: () => null }));
vi.mock("react-pdf", () => ({
  Document: () => null,
  Page: () => null,
  pdfjs: { GlobalWorkerOptions: {} },
}));

test("shows the owner's name on the home page", () => {
  window.scrollTo = () => {};
  render(<App />);
  expect(screen.getAllByText(/Amin Tai/).length).toBeGreaterThan(0);
});
