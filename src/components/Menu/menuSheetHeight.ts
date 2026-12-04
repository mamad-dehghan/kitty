type menuHeightItem = "separator" | { items?: unknown };

// Keep these in sync with Menu.scss (menu padding and row heights) and
// Divider.scss (1px line plus 8px block margins).
const MENU_PADDING = 24;
const ROW_HEIGHT = 56;
const COMPACT_ROW_HEIGHT = 48;
const SEPARATOR_HEIGHT = 17;
const BACK_DIVIDER_HEIGHT = SEPARATOR_HEIGHT;

export const menuSheetHeight = (
  items: menuHeightItem[],
  compact = false,
  hasBack = false,
) => {
  const rowHeight = compact ? COMPACT_ROW_HEIGHT : ROW_HEIGHT;
  const listHeight = items.reduce(
    (height, item) =>
      height + (item === "separator" ? SEPARATOR_HEIGHT : rowHeight),
    0,
  );
  const backHeight = hasBack ? rowHeight + BACK_DIVIDER_HEIGHT : 0;

  return MENU_PADDING + backHeight + listHeight;
};
