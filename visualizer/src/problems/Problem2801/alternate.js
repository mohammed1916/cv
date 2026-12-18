import { countUpTo, digitsOf } from '../families/digitDp/digitDp.js';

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

export function solveAlternate({ low, high }) {
  const count = b => countUpTo(digitsOf(b), {
    init: -1,
    step: (last, d) => (last === -1 || Math.abs(last - d) === 1 ? d : null),
    accept: (last, started) => started,
  });
  const lowOk = (() => { const ds = [...low].map(Number); return ds.every((d, i) => i === 0 || Math.abs(ds[i - 1] - d) === 1) ? 1n : 0n; })();
  const total = count(BigInt(high)) - count(BigInt(low)) + lowOk;
  return Number(((total % MOD) + MOD) % MOD);
}
