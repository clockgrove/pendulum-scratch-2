import { digitMax, digitMin } from "./math.mjs";

/** The largest decimal digit of the integer `n` plus the smallest; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitMaxPlusMin121019501(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMaxPlusMin121019501: n must be an integer");
  }
  return digitMax(n) + digitMin(n);
}
