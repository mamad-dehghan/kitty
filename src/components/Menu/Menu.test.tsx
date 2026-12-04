import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "Menu.tsx"), "utf8");
const scss = readFileSync(join(import.meta.dir, "Menu.scss"), "utf8");

test("menu uses a drawer sheet on small screens", () => {
  expect(source).toContain("isSheetLayout(media, breakpoint)");
  expect(source).toContain('direction="bottom"');
  expect(source).toContain('variant="sheet"');
  expect(source).toContain("aria-label={ariaLabel ?? \"Menu\"}");
});

test("menu sheet drops its floating surface styles", () => {
  expect(scss).toContain(".menu.menu--sheet");
  expect(scss).toContain("position: static");
  expect(scss).toContain("background-color: transparent");
  expect(scss).toContain("box-shadow: none");
});

test("mobile menu no longer uses the old fixed bottom panel", () => {
  expect(scss).not.toContain("@media (width <= 480px)");
  expect(scss).not.toContain("mobile-menu-up");
});
