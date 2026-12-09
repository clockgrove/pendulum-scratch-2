/** The digital root of the integer `n`: its decimal digits summed until one digit remains; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitalRoot10(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitalRoot10: n must be an integer");
  }
  let x = Math.abs(n);
  while (x >= 10) {
    let sum = 0;
    do {
      sum += x % 10;
      x = Math.floor(x / 10);
    } while (x > 0);
    x = sum;
  }
  return x;
}
