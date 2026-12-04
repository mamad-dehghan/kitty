import { type breakPointType, breakPoints } from "./types";

export const mediaToClass = (media?: breakPointType) => {
  const breakpointValues = Object.values(breakPoints);

  if (media === undefined)
    return breakpointValues.map((breakpoint) => `${breakpoint}-to-${breakpoint}`);

  if (typeof media === "string") {
    if (!breakpointValues.includes(media)) return false;
    return breakpointValues.map((breakpoint) => `${breakpoint}-to-${media}`);
  }

  return breakpointValues.map(
    (breakpoint) => `${breakpoint}-to-${media[breakpoint] ?? breakpoint}`,
  );
};

export const mediaAt = (
  media: breakPointType | undefined,
  breakpoint: breakPoints,
): breakPoints =>
  typeof media === "string" ? media : (media?.[breakpoint] ?? breakpoint);

export const isSheetLayout = (
  media: breakPointType | undefined,
  breakpoint: breakPoints,
) => {
  const layout = mediaAt(media, breakpoint);
  return layout === breakPoints.sm || layout === breakPoints.md;
};
