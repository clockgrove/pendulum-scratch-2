import { digitSum } from "./math.mjs";

/** The square of the digit sum of the integer `n` (src/math.mjs digitSum), ignoring sign. A non-integer throws digitSum's RangeError. */
export function digitSumSquared121019500(n) {
  const s = digitSum(n);
  return s * s;
}
