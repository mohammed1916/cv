import { countUpTo, digitsOf } from '../families/digitDp/digitDp.js';

// Alternate method: digit DP on the prefix. A powerful integer is p followed by the fixed suffix s,
// so count prefixes p whose digits are all at most limit and whose number stays within the bound.
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log n · 10)',
  space: 'O(log n)',
  summary: 'Since s is a fixed suffix, every powerful number is p·10^len(s) + s. Count the prefixes p with digits at most limit that keep the number within the bound, then take the difference between finish and start-1.',
  python: `def count_powerful_upto(bound, limit, s):
    if any(int(c) > limit for c in s):
        return 0
    m = len(s)
    if bound < int(s):
        return 0
    top = (bound - int(s)) // (10 ** m)
    digits = list(map(int, str(top)))
    memo = {}
    def go(pos, tight, started):
        if pos == len(digits):
            return 1
        key = (pos, tight, started)
        if key in memo:
            return memo[key]
        hi = digits[pos] if tight else 9
        total = 0
        for d in range(hi + 1):
            if d > limit:
                continue
            total += go(pos + 1, tight and d == hi, started or d != 0)
        memo[key] = total
        return total
    return go(0, True, False)`,
};

export function solveAlternate({ start, finish, limit, s }) {
  const sBig = BigInt(s);
  const m = BigInt(10 ** s.length);
  const sOk = [...s].every(c => Number(c) <= limit);
  const count = b => {
    if (!sOk || b < sBig) return 0n;
    const top = (b - sBig) / m;
    return countUpTo(digitsOf(top), {
      init: 0,
      step: (st, d) => (d > limit ? null : st),
      accept: () => true,
    });
  };
  return Number(count(BigInt(finish)) - count(BigInt(start) - 1n));
}
