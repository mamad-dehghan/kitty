/** Split a raw tag string into committed tags. */
export const parseTags = (value: string): string[] =>
  value.split(/[\s,]+/).filter(Boolean);

/** Serialize committed tags into the controlled value. */
export const serializeTags = (tags: string[]): string => tags.join(",");

/**
 * Commit the completed parts of a draft; text after the last separator
 * stays in the draft.
 */
export const commitDraft = (
  tags: string[],
  draft: string,
): { tags: string[]; draft: string } => {
  const parts = draft.split(/[\s,]+/);
  const rest = parts.pop() ?? "";
  const committed = parts.filter(Boolean);
  return {
    tags: committed.length ? [...tags, ...committed] : tags,
    draft: rest,
  };
};
