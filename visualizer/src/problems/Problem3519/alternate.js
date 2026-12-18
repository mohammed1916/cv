import { countUpTo, digitsOf } from '../families/digitDp/digitDp.js';

// Alternate method: digit DP in base b. The state is the last digit; each digit must be at least the one before.
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log_b r · b)',
  space: 'O(log_b r · b)',
  summary: 'Walk the base-b digits of the bound. The state is the last digit placed, and the next digit may not drop below it. Count numbers up to r and up to l-1, then take the difference modulo 10^9+7.',
  python: `def count_non_decreasing_upto(bound, b):
    digits = []
    x = bound
    while x:
        digits.append(x % b)
        x //= b
    digits.reverse()
    memo = {}
    def go(pos, tight, started, last):
        if pos == len(digits):
            return 1 if started else 0
        key = (pos, tight, started, last)
        if key in memo:
            return memo[key]
        limit = digits[pos] if tight else b - 1
        total = 0
        for d in range(limit + 1):
            nt = tight and d == limit
            if not started and d == 0:
                total += go(pos + 1, nt, False, -1)
            elif last == -1 or d >= last:
                total += go(pos + 1, nt, True, d)
        memo[key] = total
        return total
    return go(0, True, False, -1)`,
};

const MOD = 1000000007n;

import { digitTrace, DIGIT_PHASES } from '../families/digitDp/digitDp.js';

// The state is the last digit placed in base b; the next digit may not drop below it.
export const phases = DIGIT_PHASES;
export function trace({ l, r, b }) {
  const spec = { base: b, init: -1, step: (last, d) => (last === -1 || d >= last ? d : null), accept: () => true };
  return digitTrace([
    { label: 'Up to r', bound: digitsOf(BigInt(r), b), sign: 1, spec },
    { label: 'Up to l − 1', bound: digitsOf(BigInt(l) - 1n, b), sign: -1, spec },
  ], { mod: MOD });
}

export function solveAlternate(input) {
  return Number(trace(input).result);
}
