// Alternate method: digit DP that carries two numbers per state: how many completions exist,
// and how many 1s they contain in total. Reading the digits left to right needs no place-value formula.
export const alternate = {
  id: 'digit-dp',
  method: 'Digit DP',
  time: 'O(log n)',
  space: 'O(log n)',
  summary: 'For each prefix state, track the number of digit strings that can complete it and the total number of 1s across those strings. Digit 1 adds one 1 to every completion that follows it.',
  python: `def count_digit_one(n):
    digits = list(map(int, str(n)))
    memo = {}
    def go(pos, tight):
        # returns (number of completions, total number of 1s in all completions)
        if pos == len(digits):
            return 1, 0
        key = (pos, tight)
        if key in memo:
            return memo[key]
        limit = digits[pos] if tight else 9
        cnt = ones = 0
        for d in range(limit + 1):
            c, o = go(pos + 1, tight and d == limit)
            cnt += c
            ones += o + (c if d == 1 else 0)
        memo[key] = (cnt, ones)
        return memo[key]
    return go(0, True)[1]`,
};

import { digitTrace, DIGIT_PHASES, digitsOf } from '../families/digitDp/digitDp.js';

// The state is the number of 1s so far. Each completed string contributes its 1s, so the total is the sum of
// (ones in the state) times (how many prefixes reach it).
export const phases = DIGIT_PHASES;
export function trace(n) {
  return digitTrace([{
    label: 'Count 1s up to n',
    bound: digitsOf(n),
    sign: 1,
    spec: { init: 0, step: (ones, d) => ones + (d === 1 ? 1 : 0), accept: () => true, weight: ones => BigInt(ones) },
  }]);
}

export function solveAlternate(n) {
  return Number(trace(n).result);
}
