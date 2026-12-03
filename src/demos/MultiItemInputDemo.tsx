import { useState } from "react";
import { MultiItemInput } from "../components";
import { colorOptions, fillOptions } from "../providers/Theme/types";
import { DemoNote, DemoPage, DemoSection } from "./DemoLayout";

export const MultiItemInputDemo = () => {
  const [tags, setTags] = useState("react,typescript");
  const [emptyTags, setEmptyTags] = useState("");
  const [tonalTags, setTonalTags] = useState("scss,palette");
  const [manyTags, setManyTags] = useState(
    "react,typescript,scss,vite,bun,git,design,tokens,palette,typography,elevation,animation,breakpoint,provider,overlay,portal,chip,input,select",
  );

  return (
    <DemoPage
      title="MultiItemInput"
      description="Input that turns words into removable FilterChips on space, comma or Enter."
    >
      <DemoSection title="With tags">
        <MultiItemInput
          id="demo-tags"
          label="Tags"
          value={tags}
          onChange={setTags}
        />
        <code>{tags || "(empty)"}</code>
      </DemoSection>

      <DemoSection title="Empty">
        <MultiItemInput
          id="demo-empty-tags"
          label="Skills"
          value={emptyTags}
          onChange={setEmptyTags}
          placeholder="react typescript scss"
          fill={fillOptions.outline}
          colorMode={colorOptions.secondary}
        />
      </DemoSection>

      <DemoSection title="Tonal">
        <MultiItemInput
          id="demo-tonal-tags"
          label="Stack"
          value={tonalTags}
          onChange={setTonalTags}
          fill={fillOptions.tonal}
        />
      </DemoSection>

      <DemoSection title="Max height">
        <MultiItemInput
          id="demo-many-tags"
          label="Keywords"
          value={manyTags}
          onChange={setManyTags}
          maxHeight="8rem"
          fullWidth
        />
      </DemoSection>

      <DemoNote>
        Click a chip to remove it. Space, comma, Enter or blur commits the
        typed text; Backspace on an empty input removes the last tag. The
        controlled value is the comma separated string of committed tags.
      </DemoNote>
    </DemoPage>
  );
};
