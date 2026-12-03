import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { useDeferredState } from "./useDeferredState";

const DeferredProbe = ({
  value,
  initial,
}: {
  value: boolean;
  initial?: boolean;
}) => {
  const deferred = useDeferredState(value, 200, initial);
  return <span data-deferred={String(deferred)} />;
};

test("useDeferredState defaults to the current value", () => {
  const markup = renderToStaticMarkup(<DeferredProbe value={true} />);

  expect(markup).toContain('data-deferred="true"');
});

test("useDeferredState honors an explicit initial value", () => {
  const markup = renderToStaticMarkup(
    <DeferredProbe value={true} initial={false} />,
  );

  expect(markup).toContain('data-deferred="false"');
});
