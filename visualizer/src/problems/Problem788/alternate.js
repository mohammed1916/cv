
// Alternate method: digit DP. The state records whether a rotated digit has changed the number so far.
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log n)',
  space: 'O(log n)',
  summary: 'Each digit is checked once. 3, 4 and 7 can never be rotated, so they end the branch. 2, 5, 6 and 9 change the number, so they set a flag. Count numbers that end with the flag set.',
  python: `def rotated_digits(n):
    digits = list(map(int, str(n)))
    memo = {}
    def go(pos, tight, started, changed):
        if pos == len(digits):
            return 1 if started and changed else 0
        key = (pos, tight, started, changed)
        if key in memo:
            return memo[key]
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            nt = tight and d == limit
            if not started and d == 0:
                total += go(pos + 1, nt, False, False)
            elif d in (3, 4, 7):
                continue
            else:
                total += go(pos + 1, nt, True, changed or d in (2, 5, 6, 9))
        memo[key] = total
        return total
    return go(0, True, False, False)`,
};

import { digitTrace, DIGIT_PHASES, digitsOf } from '../families/digitDp/digitDp.js';

// The state is whether a changing digit (2, 5, 6, 9) has appeared. 3, 4 and 7 end the branch.
export const phases = DIGIT_PHASES;
export function trace(n) {
  return digitTrace([{
    label: 'Count good numbers up to n',
    bound: digitsOf(n),
    sign: 1,
    spec: {
      init: 0,
      step: (changed, d) => {
        if (d === 3 || d === 4 || d === 7) return null;
        return d === 2 || d === 5 || d === 6 || d === 9 ? 1 : changed;
      },
      accept: changed => changed === 1,
    },
  }]);
}

export function solveAlternate(n) {
  return Number(trace(n).result);
}
