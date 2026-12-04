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

test("sheet nested items drill down through MultiContent", () => {
  expect(source).toContain("MultiContent");
  expect(source).toContain("onNestedOpen");
  expect(source).toContain("menuSheetHeight");
  expect(source).toContain('title="Back"');
});

test("sheet level box animates its height", () => {
  expect(scss).toContain(".menu-sheet-levels");
  expect(scss).toContain("transition: height 300ms");
  expect(scss).toContain("height: 100%");
});

test("sheet rows use touch heights", () => {
  expect(scss).toMatch(
    /\.menu\.menu--sheet[\s\S]*?\.menu-item\s*\{\s*height:\s*56px/,
  );
  expect(scss).toMatch(/&\.compact \.menu-item\s*\{\s*height:\s*48px/);
});

test("back row mirrors the nested menu caret", () => {
  expect(source).toContain("LeadingIcon={CaretLeftIcon}");
  expect(source).toContain('leadingIconWeight="fill"');
  expect(source).toContain('TrailingIcon={<CaretRightIcon weight={"fill"} />}');
  expect(source).not.toContain("ArrowLeftIcon");
});

test("mobile menu no longer uses the old fixed bottom panel", () => {
  expect(scss).not.toContain("@media (width <= 480px)");
  expect(scss).not.toContain("mobile-menu-up");
});
