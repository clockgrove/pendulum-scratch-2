/** The smallest decimal digit of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function minDigit(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("minDigit: n must be an integer");
  }
  let x = Math.abs(n);
  let smallest = 9;
  do {
    smallest = Math.min(smallest, x % 10);
    x = Math.floor(x / 10);
  } while (x > 0);
  return smallest;
}
