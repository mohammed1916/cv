
// Alternate method: digit DP. The state is the set of digits already used (a bitmask).
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log n · 2^10 · 10)',
  space: 'O(log n · 2^10)',
  summary: 'Walk the digits of n from the most significant end. The state is the set of digits used so far; a digit already in the set ends the branch. Count every completed string that is at most n.',
  python: `def count_special(n):
    digits = list(map(int, str(n)))
    memo = {}
    def go(pos, tight, started, mask):
        if pos == len(digits):
            return 1 if started else 0
        key = (pos, tight, started, mask)
        if key in memo:
            return memo[key]
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            nt = tight and d == limit
            if not started and d == 0:
                total += go(pos + 1, nt, False, 0)
            elif not (mask >> d) & 1:
                total += go(pos + 1, nt, True, mask | (1 << d))
        memo[key] = total
        return total
    return go(0, True, False, 0)`,
};

import { digitTrace, DIGIT_PHASES, digitsOf } from '../families/digitDp/digitDp.js';

// The state is the bitmask of digits already used. A repeated digit ends the branch.
export const phases = DIGIT_PHASES;
export function trace(n) {
  return digitTrace([{
    label: 'Count distinct-digit numbers up to n',
    bound: digitsOf(n),
    sign: 1,
    spec: { init: 0, step: (mask, d) => ((mask >> d) & 1 ? null : mask | (1 << d)), accept: () => true },
  }]);
}

export function solveAlternate(n) {
  return Number(trace(n).result);
}
