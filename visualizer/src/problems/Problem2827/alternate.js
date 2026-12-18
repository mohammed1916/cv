import { countUpTo, digitsOf } from '../families/digitDp/digitDp.js';

// Alternate method: digit DP. The state holds (even digits minus odd digits, value mod k).
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log n · (log n · k) · 10)',
  space: 'O(log n · (log n · k))',
  summary: 'Track the running balance of even minus odd digits and the remainder of the prefix modulo k. A number is beautiful when both end at zero. Count up to high and up to low-1.',
  python: `def count_beautiful_upto(bound, k):
    digits = list(map(int, str(bound)))
    memo = {}
    def go(pos, tight, started, bal, rem):
        if pos == len(digits):
            return 1 if started and bal == 0 and rem == 0 else 0
        key = (pos, tight, started, bal, rem)
        if key in memo:
            return memo[key]
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            nt = tight and d == limit
            if not started and d == 0:
                total += go(pos + 1, nt, False, 0, 0)
            else:
                nb = bal + (1 if d % 2 == 0 else -1)
                total += go(pos + 1, nt, True, nb, (rem * 10 + d) % k)
        memo[key] = total
        return total
    return go(0, True, False, 0, 0)`,
};

import { digitTrace, DIGIT_PHASES } from '../families/digitDp/digitDp.js';

// The state is (even digits minus odd digits, value mod k). Beautiful = both are zero at the end.
export const phases = DIGIT_PHASES;
export function trace({ low, high, k }) {
  const spec = {
    init: '0,0',
    step: (state, d) => {
      const [bal, rem] = state.split(',').map(Number);
      return `${bal + (d % 2 === 0 ? 1 : -1)},${(rem * 10 + d) % k}`;
    },
    accept: state => state === '0,0',
  };
  return digitTrace([
    { label: 'Up to high', bound: digitsOf(BigInt(high)), sign: 1, spec },
    { label: 'Up to low − 1', bound: digitsOf(BigInt(low) - 1n), sign: -1, spec },
  ]);
}

export function solveAlternate(input) {
  return Number(trace(input).result);
}
