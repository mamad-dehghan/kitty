import {
  CopyIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { Button, Menu } from "../components";
import { breakPoints, fillOptions } from "../providers/Theme/types";
import {
  DemoNote,
  DemoPage,
  DemoRow,
  DemoSection,
} from "./DemoLayout";

const items = [
  {
    label: "Edit",
    leadingIcon: PencilSimpleIcon,
    onClick: () => undefined,
  },
  {
    label: "Duplicate",
    leadingIcon: CopyIcon,
    onClick: () => undefined,
  },
  "separator" as const,
  {
    label: "Share",
    leadingIcon: ShareNetworkIcon,
    items: [
      { label: "Copy link", onClick: () => undefined },
      { label: "Email", onClick: () => undefined },
      { label: "Message", onClick: () => undefined },
    ],
  },
  {
    label: "Delete",
    leadingIcon: TrashIcon,
    onClick: () => undefined,
  },
];

export const MenuDemo = () => {
  const [targetEl, setTargetEl] = useState<DOMRect>();
  const [compactTargetEl, setCompactTargetEl] = useState<DOMRect>();
  const [sheetOpen, setSheetOpen] = useState(false);

  const close = () => setTargetEl(undefined);
  const closeCompact = () => setCompactTargetEl(undefined);
  const closeSheet = () => setSheetOpen(false);

  return (
    <DemoPage
      title="Menu"
      description="Portalled menu with icons, separators and nested submenus. Below 600px it opens as a Drawer sheet."
    >
      <DemoSection title="Nested menu">
        <DemoRow>
          <Button
            fill={fillOptions.outline}
            onClick={(event) =>
              setTargetEl(event.currentTarget.getBoundingClientRect())
            }
          >
            Open menu
          </Button>
        </DemoRow>

        <Menu
          isOpen={Boolean(targetEl)}
          targetEl={targetEl}
          onClose={close}
          items={items}
          ariaLabel="Actions"
          hideLeadingIcon={false}
        />

        <DemoNote>
          Nested items open a second menu on desktop; in the sheet they
          drill down to a new list with a Back row.
        </DemoNote>
      </DemoSection>

      <DemoSection title="Compact, fit content">
        <DemoRow>
          <Button
            fill={fillOptions.tonal}
            onClick={(event) =>
              setCompactTargetEl(event.currentTarget.getBoundingClientRect())
            }
          >
            Compact menu
          </Button>
        </DemoRow>

        <Menu
          isOpen={Boolean(compactTargetEl)}
          targetEl={compactTargetEl}
          onClose={closeCompact}
          compact
          fitContent
          hideLeadingIcon
          ariaLabel="Actions"
          items={[
            { label: "First", onClick: closeCompact },
            { label: "Second", onClick: closeCompact },
          ]}
          position={[{ vertical: "bottom", horizontal: "right" }]}
        />
      </DemoSection>

      <DemoSection
        title="Forced sheet"
        description="media={breakPoints.md} uses the sheet layout at every width; media={breakPoints.lg} keeps the menu anchored."
      >
        <DemoRow>
          <Button
            fill={fillOptions.tonal}
            onClick={() => setSheetOpen(true)}
          >
            Open sheet menu
          </Button>
        </DemoRow>

        <Menu
          isOpen={sheetOpen}
          onClose={closeSheet}
          media={breakPoints.md}
          items={[
            {
              label: "Edit",
              leadingIcon: PencilSimpleIcon,
              onClick: closeSheet,
            },
            {
              label: "Delete",
              leadingIcon: TrashIcon,
              onClick: closeSheet,
            },
            {
              label: "Share",
              leadingIcon: ShareNetworkIcon,
              items: [
                { label: "Copy link", onClick: closeSheet },
                { label: "Email", onClick: closeSheet },
                { label: "Message", onClick: closeSheet },
              ],
            },
          ]}
          ariaLabel="Actions"
        />

        <DemoNote>
          The sheet uses the Drawer bottom variant: the Drawer provides the
          surface and rounded top edge, while the menu itself becomes
          transparent.
        </DemoNote>
      </DemoSection>
    </DemoPage>
  );
};
