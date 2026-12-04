import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "Drawer.tsx"), "utf8");
const scss = readFileSync(join(import.meta.dir, "Drawer.scss"), "utf8");

test("drawer starts closed so the first mount animates", () => {
  expect(source).toContain("useDeferredState(isOpen, isOpen ? 0 : 200, false)");
});

test("drawer keeps its edge while closing", () => {
  expect(source).toContain(
    "const [renderedDirection, setRenderedDirection] = useState(direction)",
  );
  expect(source).toContain("if (isOpen && renderedDirection !== direction)");
  expect(source).toContain("direction-${renderedDirection}");
});

test("drawer blocks lower layers and closes on Escape by default", () => {
  expect(source).toContain("blockBottomLayers = true");
  expect(source).toContain("closeOnEscape = true");
});

test("drawer applies the sheet variant classes", () => {
  expect(source).toContain("drawer-layer--sheet");
  expect(source).toContain("drawer-content--sheet");
});

test("sheet variant styles every edge", () => {
  for (const direction of ["left", "right", "top", "bottom"]) {
    expect(scss).toContain(`.direction-${direction} .drawer-content--sheet`);
  }
});

test("sheet variant disables the backdrop blur", () => {
  expect(scss).toMatch(/&\.drawer-layer--sheet\s*\{\s*backdrop-filter:\s*none/);
});
