import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { MultiItemInput } from "./MultiItemInput";
import { commitDraft, parseTags, serializeTags } from "./tags";

test("parseTags splits on commas and whitespace and drops empties", () => {
  expect(parseTags("react, typescript,,scss ")).toEqual([
    "react",
    "typescript",
    "scss",
  ]);
  expect(parseTags("")).toEqual([]);
});

test("commitDraft commits completed parts and keeps trailing text", () => {
  expect(commitDraft(["a"], "b,c")).toEqual({ tags: ["a", "b"], draft: "c" });
  expect(commitDraft(["a"], "b,")).toEqual({ tags: ["a", "b"], draft: "" });
  expect(commitDraft(["a"], "b")).toEqual({ tags: ["a"], draft: "b" });
  expect(commitDraft(["a"], "")).toEqual({ tags: ["a"], draft: "" });
});

test("serializeTags joins with commas", () => {
  expect(serializeTags(["a", "b"])).toBe("a,b");
});

test("renders committed tags as removable chips", () => {
  const markup = renderToStaticMarkup(
    <MultiItemInput id="tags" value="react,typescript" onChange={() => {}} />,
  );

  expect(markup).toContain("react</button>");
  expect(markup).toContain("typescript</button>");
  expect(markup).toContain('aria-label="Remove react"');
  expect(markup).toContain('data-filled="true"');
});

test("empty value renders no chips and a resting label", () => {
  const markup = renderToStaticMarkup(
    <MultiItemInput id="tags" label="Tags" value="" onChange={() => {}} />,
  );

  expect(markup).toContain('data-filled="false"');
  expect(markup).not.toContain("filter-chip");
});

test("caps the scrolling chip area, not the label zone", () => {
  const markup = renderToStaticMarkup(
    <MultiItemInput
      id="tags"
      value="react"
      onChange={() => {}}
      maxHeight="8rem"
    />,
  );

  expect(markup).toContain(
    'class="tags-input--scroll" style="max-height:8rem"',
  );
});

test("the whole field reads as editable", () => {
  const scss = readFileSync(
    join(import.meta.dir, "MultiItemInput.scss"),
    "utf8",
  );

  expect(scss).toContain("cursor: text");
});

test("submits committed tags through a hidden input", () => {
  const markup = renderToStaticMarkup(
    <MultiItemInput
      id="tags"
      name="tags"
      value="react,typescript"
      onChange={() => {}}
    />,
  );

  expect(markup).toContain('type="hidden"');
  expect(markup).toContain('name="tags"');
  expect(markup).toContain('value="react,typescript"');
});
