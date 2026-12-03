import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "Drawer.tsx"), "utf8");

test("drawer starts closed so the first mount animates", () => {
  expect(source).toContain("useDeferredState(isOpen, isOpen ? 0 : 200, false)");
});
