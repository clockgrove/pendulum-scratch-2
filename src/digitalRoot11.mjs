import { digitSum } from "./math.mjs";

/** The digital root of the integer `n`: digitSum (src/math.mjs) applied until one digit remains, ignoring sign. A non-integer throws digitSum's RangeError. */
export function digitalRoot11(n) {
  let r = digitSum(n);
  while (r >= 10) r = digitSum(r);
  return r;
}
