# pendulum-scratch

A throwaway repository for checking Clockgrove Pendulum releases end to end. Nothing here is real work.

## Math module

`src/math.mjs` exports `add` and `multiply(a, b)`, which returns the product of `a` and `b`.

```js
import { multiply } from "./src/math.mjs";
multiply(3, 4); // 12
```

It also exports `subtract(a, b)`, which returns `a` minus `b`.

```js
import { subtract } from "./src/math.mjs";
subtract(10, 4); // 6
```

It also exports `clamp(value, min, max)`, which returns `min` when `value < min`, `max` when `value > max`, and `value` otherwise. It throws a `RangeError` when `min > max`.

```js
import { clamp } from "./src/math.mjs";
clamp(42, 0, 10); // 10
```

It also exports `sum(values)`, which returns the total of an array of numbers. It returns `0` when `values` is empty.

```js
import { sum } from "./src/math.mjs";
sum([1, 2, 3]); // 6
```

It also exports `square(x)`, which returns `x` times `x`.

```js
import { square } from "./src/math.mjs";
square(3); // 9
```

It also exports `median(values)`, which returns the middle value of the sorted numbers, or the mean of the two middle values when the count is even. It throws a `RangeError` when `values` is empty.

```js
import { median } from "./src/math.mjs";
median([3, 1, 2]); // 2
```

It also exports `max(values)`, which returns the largest number in an array of numbers. It throws a `RangeError` when `values` is empty.

```js
import { max } from "./src/math.mjs";
max([3, 9, 2]); // 9
```

It also exports `min(values)`, which returns the smallest number in an array. It throws a `RangeError` when `values` is empty.

```js
import { min } from "./src/math.mjs";
min([3, 9, 2]); // 2
```

It also exports `range(values)`, which returns the largest number in an array minus the smallest. It throws a `RangeError` when `values` is empty.

```js
import { range } from "./src/math.mjs";
range([3, 9, 2]); // 7
```

It also exports `mean(values)`, which returns the arithmetic mean of an array of numbers. It throws a `RangeError` when `values` is empty.

```js
import { mean } from "./src/math.mjs";
mean([2, 4, 9]); // 5
```

It also exports `product(values)`, which returns the product of an array of numbers. It returns `1` when `values` is empty.

```js
import { product } from "./src/math.mjs";
product([2, 3, 4]); // 24
```

It also exports `abs(x)`, which returns `x` when it is zero or positive and `-x` when it is negative.

```js
import { abs } from "./src/math.mjs";
abs(-5); // 5
```

It also exports `sign(x)`, which returns `1` when `x` is greater than zero, `-1` when it is less than zero, and `0` when it is zero. For `NaN` or any input that is not a number it returns `NaN`, like `Math.sign`.

```js
import { sign } from "./src/math.mjs";
sign(-3); // -1
```

It also exports `lerp(a, b, t)`, which returns `a + (b - a) * t`, the point `t` of the way from `a` to `b`.

```js
import { lerp } from "./src/math.mjs";
lerp(0, 10, 0.5); // 5
```

It also exports `cube(x)`, which returns `x * x * x`.

```js
import { cube } from "./src/math.mjs";
cube(3); // 27
```

It also exports `isEven(n)`, which returns `true` when `n % 2 === 0` and `false` otherwise.

```js
import { isEven } from "./src/math.mjs";
isEven(4); // true
```

It also exports `isOdd(n)`, which returns `true` when `n` is an odd integer and `false` otherwise.

```js
import { isOdd } from "./src/math.mjs";
isOdd(3); // true
```

It also exports `factorial(n)`, which returns `n!`, the product `n * (n - 1) * ... * 1`, and `1` when `n` is `0`. It throws a `RangeError` when `n` is negative or not an integer.

```js
import { factorial } from "./src/math.mjs";
factorial(5); // 120
```

It also exports `gcd(a, b)`, which returns the greatest common divisor of the integers `a` and `b` as a non-negative number. The sign of either argument does not matter, and `gcd(0, 0)` is `0`.

```js
import { gcd } from "./src/math.mjs";
gcd(12, 18); // 6
```

It also exports `lcm(a, b)`, which returns the least common multiple of the integers `a` and `b` as a non-negative number. The sign of either argument does not matter, and it returns `0` when either argument is `0`. It throws a `RangeError` when `a` or `b` is not an integer.

```js
import { lcm } from "./src/math.mjs";
lcm(4, 6); // 12
```

It also exports `isPrime(n)`, which returns `true` when the integer `n` is a prime and `false` otherwise, including for `n` below `2`. It throws a `TypeError` when `n` is not an integer.

```js
import { isPrime } from "./src/math.mjs";
isPrime(13); // true
```

It also exports `digitSum(n)`, which returns the sum of the decimal digits of the integer `n`, ignoring its sign. It throws a `RangeError` when `n` is not an integer.

```js
import { digitSum } from "./src/math.mjs";
digitSum(1234); // 10
```

It also exports `fibonacci(n)`, which returns the `n`th Fibonacci number, with `fibonacci(0)` = `0` and `fibonacci(1)` = `1`. It throws a `RangeError` when `n` is negative or not an integer.

```js
import { fibonacci } from "./src/math.mjs";
fibonacci(10); // 55
```

It also exports `triangular(n)`, which returns the `n`th triangular number, `n * (n + 1) / 2`. It throws a `RangeError` when `n` is negative or not an integer.

```js
import { triangular } from "./src/math.mjs";
triangular(4); // 10
```

It also exports `isPerfectSquare(n)`, which returns `true` when the integer `n` is the square of an integer and `false` otherwise, including for negative `n`. It throws a `RangeError` when `n` is not an integer.

```js
import { isPerfectSquare } from "./src/math.mjs";
isPerfectSquare(16); // true
```

It also exports `isPowerOfTwo(n)`, which returns `true` when the integer `n` is a positive power of two (1, 2, 4, 8, …) and `false` otherwise, including for `0` and negative `n`. It throws a `RangeError` when `n` is not an integer.

```js
import { isPowerOfTwo } from "./src/math.mjs";
isPowerOfTwo(64); // true
```

It also exports `digitCount(n)`, which returns the number of decimal digits in the absolute value of the integer `n`, with `digitCount(0)` = `1`. It throws a `RangeError` when `n` is not an integer.

```js
import { digitCount } from "./src/math.mjs";
digitCount(-1000); // 4
```

It also exports `countDigit(n, d)`, which returns how many times the decimal digit `d` appears in the integer `n`, ignoring its sign, with `countDigit(0, 0)` = `1`. It throws a `RangeError` when `n` is not an integer or `d` is not an integer from 0 to 9.

```js
import { countDigit } from "./src/math.mjs";
countDigit(-505, 5); // 2
```

It also exports `uniqueDigitCount(n)`, which returns how many distinct decimal digits the integer `n` has, ignoring its sign, with `uniqueDigitCount(0)` = `1`. It throws a `RangeError` when `n` is not an integer.

```js
import { uniqueDigitCount } from "./src/math.mjs";
uniqueDigitCount(-707); // 2
```

## Stats command

`node src/stats.mjs` reads numbers from standard input and prints one JSON object with their `count`, `mean`, `median`, `min` and `max`.

```sh
printf '9\n-1 3 5\n' | node src/stats.mjs
# {"count":4,"mean":4,"median":4,"min":-1,"max":9}
```

`node src/stats.mjs --help` prints a usage line on standard output and exits with status 0 without reading standard input.

```sh
node src/stats.mjs --help
# Usage: node src/stats.mjs [--help] < numbers.txt
```

Numbers are separated by whitespace (spaces, tabs or newlines). Each has an optional sign, digits with an optional fraction, and an optional exponent, such as `-1.5`, `.5` or `1e3`. Hex, `Infinity`, `NaN` and trailing letters are not accepted.

Large finite values are handled even when their sum would overflow:

```sh
printf '1.7976931348623157e308 1.7976931348623157e308 1.7976931348623157e308\n' | node src/stats.mjs
# {"count":3,"mean":1.7976931348623157e+308,"median":1.7976931348623157e+308,"min":1.7976931348623157e+308,"max":1.7976931348623157e+308}
```

On invalid input the command prints one message on standard error, prints nothing on standard output, and exits with status 1. This covers empty or whitespace-only input, malformed numbers, values that are not finite (such as `1e999`), and results that are not finite.

<!-- no-queue check 2026-12-02T11:01:39Z -->

<!-- no-queue check 2026-12-02T12:20:52Z -->

<!-- behind-no-queue scenario 2026-12-03T04:03:32.606Z -->

<!-- behind-no-queue scenario 2026-12-04T05:26:18.395Z -->

<!-- behind-no-queue scenario 2026-12-04T18:25:12.338Z -->

<!-- behind-no-queue scenario 2026-12-05T02:28:39.637Z -->

<!-- behind-no-queue scenario 2026-12-05T03:29:30.389Z -->

<!-- behind-no-queue scenario 2026-12-05T06:18:57.548Z -->

<!-- behind-no-queue scenario 2026-12-05T09:20:53.826Z -->

<!-- behind-no-queue scenario 2026-12-06T03:17:25.273Z -->

<!-- behind-no-queue scenario 2026-12-06T04:03:31.447Z -->

<!-- behind-no-queue scenario 2026-12-09T06:54:04.408Z -->

<!-- behind-no-queue scenario 2026-12-10T21:03:02.311Z -->

<!-- behind-no-queue scenario 2026-12-11T00:49:53.078Z -->
