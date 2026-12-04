import { expect, test } from "bun:test";
import { menuSheetHeight } from "./menuSheetHeight";

test("counts rows and separators", () => {
  expect(
    menuSheetHeight([{ items: [] }, "separator", { items: [] }], false, false),
  ).toBe(24 + 56 + 17 + 56);
});

test("counts the back row and divider", () => {
  expect(menuSheetHeight([{ items: [] }], false, true)).toBe(24 + 56 + 17 + 56);
});

test("uses compact row heights", () => {
  expect(menuSheetHeight([{ items: [] }], true, false)).toBe(24 + 48);
});
