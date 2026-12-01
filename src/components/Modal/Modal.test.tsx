import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

test("modal layer does not blur the full screen", () => {
  const scss = readFileSync(join(import.meta.dir, "Modal.scss"), "utf8");

  expect(scss).not.toContain("backdrop-filter");
});
