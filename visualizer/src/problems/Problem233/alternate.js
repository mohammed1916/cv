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

export function solveAlternate(n) {
  const digits = String(n).split('').map(Number);
  const memo = new Map();
  const go = (pos, tight) => {
    if (pos === digits.length) return [1, 0];
    const key = `${pos}|${tight ? 1 : 0}`;
    if (memo.has(key)) return memo.get(key);
    const limit = tight ? digits[pos] : 9;
    let cnt = 0, ones = 0;
    for (let d = 0; d <= limit; d++) {
      const [c, o] = go(pos + 1, tight && d === limit);
      cnt += c;
      ones += o + (d === 1 ? c : 0);
    }
    memo.set(key, [cnt, ones]);
    return [cnt, ones];
  };
  return go(0, true)[1];
}
