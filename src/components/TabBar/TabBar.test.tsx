import { expect, test } from "bun:test";
import { ChatCircleIcon } from "@phosphor-icons/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { TabBar } from "./TabBar";
import { getTabRevealOffset } from "./TabBarParts";

const scss = readFileSync(join(import.meta.dir, "TabBar.scss"), "utf8");
const source = readFileSync(join(import.meta.dir, "TabBar.tsx"), "utf8");
const Page = () => <div />;

test("tab items share the bar width and keep labels on one line", () => {
  expect(scss).toContain("flex: 1 0 0;");
  expect(scss).toContain("white-space: nowrap;");
});

test("fixed tabs are capped at the widest label", () => {
  expect(scss).toContain("max-width: var(--tab-max-width, none);");
  expect(source).toContain('bar.style.setProperty("--tab-max-width"');
  expect(source).toContain("new ResizeObserver(updateCap)");
  expect(source).toContain("document.fonts?.ready.then(updateCap)");
});

test("capped tabs are centered but never clip when overflowing", () => {
  expect(scss).toContain("justify-content: safe center;");
});

test("primary tab indicator tracks the label width", () => {
  expect(scss).toContain("min-width: 28px;");
  expect(scss).toContain("bottom: calc(anchor(bottom) - 8px);");
  expect(scss).toContain("bottom: calc(anchor(bottom) - 14px);");
  expect(source).toMatch(
    /className="tab-title"[\s\S]*?anchorName: isActive \? anchorName : undefined/,
  );
});

test("getTabRevealOffset reveals tabs outside the bar", () => {
  const bar = { left: 0, right: 100 };

  expect(getTabRevealOffset(bar, { left: 80, right: 140 })).toBe(40);
  expect(getTabRevealOffset(bar, { left: -20, right: 30 })).toBe(-20);
  expect(getTabRevealOffset(bar, { left: 10, right: 90 })).toBe(0);
  expect(getTabRevealOffset(bar, { left: 0, right: 100 })).toBe(0);
});

test("text-only tabs render no empty icon wrapper", () => {
  const markup = renderToStaticMarkup(
    <TabBar
      scrollable={false}
      tabs={[
        { title: "Text", PageContent: Page },
        { title: "Icon", Icon: ChatCircleIcon, PageContent: Page },
      ]}
    />,
  );

  expect(markup.match(/class="tab-icon"/g)?.length ?? 0).toBe(1);
});
