import { expect, test } from "bun:test";
import { breakPoints } from "../providers/Theme/types";
import { breakpointAt } from "./useBreakpoint";

test("maps widths to kitty breakpoints", () => {
  expect(breakpointAt(360)).toBe(breakPoints.sm);
  expect(breakpointAt(480)).toBe(breakPoints.sm);
  expect(breakpointAt(481)).toBe(breakPoints.md);
  expect(breakpointAt(600)).toBe(breakPoints.md);
  expect(breakpointAt(601)).toBe(breakPoints.lg);
  expect(breakpointAt(800)).toBe(breakPoints.lg);
  expect(breakpointAt(801)).toBe(breakPoints.xl);
});
