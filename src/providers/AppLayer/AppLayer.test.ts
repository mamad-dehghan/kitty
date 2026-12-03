import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (path: string) =>
  readFileSync(join(import.meta.dir, path), "utf8");

test("overlays stack above page chrome, toasts and tooltips stay on top", () => {
  const globals = read("../../styles/globals.css");
  expect(globals).toContain("--z-index-layer: 1000");
  expect(globals).toContain("--z-index-toast: 1100");
  expect(globals).toContain("--z-index-tooltip: 1200");

  expect(read("AppLayer.scss")).toMatch(
    /z-index:\s*var\(--app-layer-z-index,\s*var\(--z-index-layer\)\)/,
  );
  expect(read("../Toast/ToastProvider.scss")).toContain(
    "--app-layer-z-index: var(--z-index-toast)",
  );
  expect(read("../Tooltip/TooltipProvider.scss")).toContain(
    "--app-layer-z-index: var(--z-index-tooltip)",
  );
});
