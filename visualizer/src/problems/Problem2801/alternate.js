
// Alternate method: digit DP. The state is the last digit placed; a stepping number changes it by exactly 1.
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log n · 10 · 10)',
  space: 'O(log n · 10)',
  summary: 'Count stepping numbers up to high and up to low, then take the difference and add low itself if it is stepping. The state is the last digit; each next digit must differ from it by exactly 1.',
  python: `def count_stepping_upto(bound):
    digits = list(map(int, str(bound)))
    memo = {}
    def go(pos, tight, started, last):
        if pos == len(digits):
            return 1 if started else 0
        key = (pos, tight, started, last)
        if key in memo:
            return memo[key]
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            nt = tight and d == limit
            if not started and d == 0:
                total += go(pos + 1, nt, False, -1)
            elif last == -1 or abs(last - d) == 1:
                total += go(pos + 1, nt, True, d)
        memo[key] = total
        return total
    return go(0, True, False, -1)`,
};

const MOD = 1000000007n;

import { digitTrace, DIGIT_PHASES, digitsOf } from '../families/digitDp/digitDp.js';

// The state is the last digit placed; the next digit must differ from it by exactly 1.
// Stepping numbers in [low, high] = (up to high) − (up to low − 1).
export const phases = DIGIT_PHASES;
const spec = {
  init: -1,
  step: (last, d) => (last === -1 || Math.abs(last - d) === 1 ? d : null),
  accept: () => true,
};
export function trace({ low, high }) {
  return digitTrace([
    { label: 'Up to high', bound: digitsOf(BigInt(high)), sign: 1, spec },
    { label: 'Up to low − 1', bound: digitsOf(BigInt(low) - 1n), sign: -1, spec },
  ], { mod: MOD });
}

export function solveAlternate(input) {
  return Number(trace(input).result);
}
