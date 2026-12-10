export const code = "M121018373";

const WORD = "m121018373";

// Words are split on whitespace only, so punctuation stays part of a word.
export function check(note) {
  const title = note?.title;
  if (typeof title !== "string") return null;
  const hit = title.split(/\s+/).some((word) => word.toLowerCase() === WORD);
  return hit ? "title contains m121018373" : null;
}
