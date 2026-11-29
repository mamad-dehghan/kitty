import { CheckIcon } from "@phosphor-icons/react";
import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { MenuItem } from "./MenuItem";

test("omits icon slots when no icon is provided", () => {
  const markup = renderToStaticMarkup(<MenuItem title="Edit" />);

  expect(markup).not.toContain("leading-icon");
  expect(markup).not.toContain("trailing-icon");
});

test("renders provided icons", () => {
  const markup = renderToStaticMarkup(
    <MenuItem
      title="Share"
      LeadingIcon={CheckIcon}
      TrailingIcon={<CheckIcon />}
    />,
  );

  expect(markup).toContain('class="leading-icon"');
  expect(markup).toContain('class="trailing-icon"');
});
