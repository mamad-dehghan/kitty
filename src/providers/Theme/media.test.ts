import { expect, test } from "bun:test";
import { breakPoints } from "./types";
import { isSheetLayout, mediaAt } from "./media";

test("mediaAt defaults to the current breakpoint", () => {
  expect(mediaAt(undefined, breakPoints.sm)).toBe(breakPoints.sm);
  expect(mediaAt(undefined, breakPoints.lg)).toBe(breakPoints.lg);
});

test("mediaAt maps a breakpoint to the requested layout", () => {
  expect(mediaAt({ md: breakPoints.lg }, breakPoints.md)).toBe(breakPoints.lg);
  expect(mediaAt(breakPoints.md, breakPoints.xl)).toBe(breakPoints.md);
});

test("isSheetLayout is true for the small layouts", () => {
  expect(isSheetLayout(undefined, breakPoints.sm)).toBe(true);
  expect(isSheetLayout(undefined, breakPoints.md)).toBe(true);
  expect(isSheetLayout(undefined, breakPoints.lg)).toBe(false);
  expect(isSheetLayout(breakPoints.md, breakPoints.xl)).toBe(true);
  expect(isSheetLayout(breakPoints.lg, breakPoints.sm)).toBe(false);
});
