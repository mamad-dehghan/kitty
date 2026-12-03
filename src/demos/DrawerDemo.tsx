import { useState } from "react";
import { Button, Divider, Drawer } from "../components";
import { fillOptions } from "../providers/Theme/types";
import {
  DemoNote,
  DemoPage,
  DemoRow,
  DemoSection,
} from "./DemoLayout";

type direction = "left" | "right" | "top" | "bottom";
const directions: direction[] = ["left", "right", "top", "bottom"];

export const DrawerDemo = () => {
  const [open, setOpen] = useState<direction | undefined>(undefined);
  const [sheetOpen, setSheetOpen] = useState<direction | undefined>(undefined);

  return (
    <DemoPage
      title="Drawer"
      description="Edge-anchored panel that blocks the rest of the interface. variant=&quot;sheet&quot; turns it into a scrolling surface on any edge."
    >
      <DemoSection title="Directions">
        <DemoRow>
          {directions.map((direction) => (
            <Button
              key={direction}
              fill={fillOptions.outline}
              onClick={() => setOpen(direction)}
            >
              {direction}
            </Button>
          ))}
        </DemoRow>

        <Drawer
          direction={open ?? "left"}
          isOpen={open !== undefined}
          onClose={() => setOpen(undefined)}
        >
          <div style={{ padding: "1.5rem", minWidth: "16rem" }}>
            <h2>Drawer</h2>
            <p>Opened from the {open} edge.</p>
            <Divider type="fullWidth" />
            <p>Drawers close on Escape, backdrop click or the button below.</p>
            <Button
              fill={fillOptions.tonal}
              onClick={() => setOpen(undefined)}
            >
              Close
            </Button>
          </div>
        </Drawer>

        <DemoNote>
          `direction` controls the edge; `isOpen` keeps the exit animation
          mounted.
        </DemoNote>
      </DemoSection>

      <DemoSection
        title="Sheet variant"
        description="A surface with a rounded free edge, capped size, scrolling content and safe-area padding. Works on every edge and drops the backdrop blur."
      >
        <DemoRow>
          {directions.map((direction) => (
            <Button
              key={direction}
              fill={fillOptions.tonal}
              onClick={() => setSheetOpen(direction)}
            >
              {direction} sheet
            </Button>
          ))}
        </DemoRow>

        <Drawer
          direction={sheetOpen ?? "bottom"}
          isOpen={sheetOpen !== undefined}
          onClose={() => setSheetOpen(undefined)}
          variant="sheet"
        >
          <div
            style={{
              padding: "1.5rem",
              display: "grid",
              gap: "0.75rem",
              minWidth: "16rem",
            }}
          >
            <h2>Sheet drawer</h2>
            <p>Opened from the {sheetOpen} edge.</p>
            <Divider type="fullWidth" />
            {Array.from({ length: 8 }, (_, index) => (
              <p key={index}>Scrollable sheet content {index + 1}.</p>
            ))}
            <Button
              fill={fillOptions.tonal}
              onClick={() => setSheetOpen(undefined)}
            >
              Close
            </Button>
          </div>
        </Drawer>

        <DemoNote>
          Left/right sheets cap their width and fill the viewport height;
          top/bottom sheets cap their height and center up to 640px.
        </DemoNote>
      </DemoSection>
    </DemoPage>
  );
};
