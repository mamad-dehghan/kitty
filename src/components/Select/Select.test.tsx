import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "Select.tsx"), "utf8");
const scss = readFileSync(join(import.meta.dir, "Select.scss"), "utf8");

test("select uses a drawer sheet on small screens", () => {
  expect(source).toContain("isSheetLayout(media, breakpoint)");
  expect(source).toContain("<Drawer");
  expect(source).toContain('variant="sheet"');
  expect(source).toContain("sheetListboxRef");
});

test("select no longer uses the old mobile width check", () => {
  expect(source).not.toContain("isMobile");
  expect(source).not.toContain("window.innerWidth <= 480");
});

test("sheet listbox owns its sizing and focus", () => {
  expect(scss).toContain(".menu.menu--sheet.select--listbox--sheet");
  expect(scss).toContain("height: auto");
  expect(scss).toContain("max-height: none");
  expect(source).toContain("tabIndex={-1}");
  expect(source).toContain("aria-activedescendant");
});
