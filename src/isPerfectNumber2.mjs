export function isPerfectNumber2(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("isPerfectNumber2: n must be a positive integer");
  }
  if (n === 1) return false;
  let sum = 1;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
      sum += d;
      const pair = n / d;
      if (pair !== d) sum += pair;
    }
  }
  return sum === n;
}
