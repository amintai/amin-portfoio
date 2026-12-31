import { expect, test } from "vitest";
import { formatDate, formatRange } from "./dates";

test("formats a full date", () => expect(formatDate("2023-01-23")).toBe("23 Jan 2023"));
test("formats a finished range", () => {
  expect(formatRange("2025-04", "2026-10")).toBe("Apr 2025 – Oct 2026");
});
test("formats a current range", () => {
  expect(formatRange("2026-10", null)).toBe("Oct 2026 – Present");
});
