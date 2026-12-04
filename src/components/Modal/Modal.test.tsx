import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "Modal.tsx"), "utf8");
const scss = readFileSync(join(import.meta.dir, "Modal.scss"), "utf8");

test("modal layer does not blur the full screen", () => {
  expect(scss).not.toContain("backdrop-filter");
});

test("modal uses a drawer sheet on small screens", () => {
  expect(source).toContain("isSheetLayout(props.media, breakpoint)");
  expect(source).toContain("<Drawer");
  expect(source).toContain('variant="sheet"');
  expect(source).toContain("ariaLabel");
});

test("modal sheet uses the drawer surface instead of its own card", () => {
  expect(scss).toContain("&--sheet");
  expect(scss).toContain("background: transparent");
  expect(scss).toContain("box-shadow: none");
  expect(scss).toMatch(/&--sheet[\s\S]*?\.modal-body\s*\{\s*overflow:\s*visible/);
});
