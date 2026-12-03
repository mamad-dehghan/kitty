import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { fillOptions } from "../../providers/Theme/types";
import { Input } from "./Input";

test("tonal fill reaches the input element", () => {
  const markup = renderToStaticMarkup(
    <Input id="tonal" fill={fillOptions.tonal} />,
  );

  expect(markup).toContain('class="input element--tonal"');
});

test("tonal field uses the container surface", () => {
  const scss = readFileSync(join(import.meta.dir, "Input.scss"), "utf8");

  expect(scss).toContain("&.element--tonal");
  expect(scss).toContain("background-color: hsl(var(--container));");
});
