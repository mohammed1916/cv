// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit DP that tracks the digit sum, digit product, the tight bound, and whether the number has started.

const SIMILAR = [
  { number: 902, title: 'Numbers At Most N Given Digit Set', relation: 'similar_to', pattern: 'digit DP with a tight bound' },
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'digit DP over positions' },
];

const CODE = `from functools import lru_cache

def count_beautiful_upto(x):
    digits = list(map(int, str(x)))

    @lru_cache(maxsize=None)
    def go(pos, total, prod, tight, started):
        if pos == len(digits):
            if not started or total == 0:
                return 0
            return 1 if prod % total == 0 else 0
        limit = digits[pos] if tight else 9
        result = 0
        for d in range(limit + 1):
            nxt_started = started or d != 0
            nxt_prod = (prod * d) if nxt_started else 1
            result += go(pos + 1, total + d, nxt_prod, tight and d == limit, nxt_started)
        return result

    return go(0, 0, 1, True, False)

def count_in_range(lo, hi):
    return count_beautiful_upto(hi) - count_beautiful_upto(lo - 1)
`;

export const template = {
  category: 'Digit DP',
  pattern: 'Digit DP with sum and product state',
  templateName: 'digit-dp-sum-product',
  title: 'Count numbers whose digit product is divisible by the digit sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Divisibility rule', text: 'Change the final test when the required relation is different.' },
    { name: 'Range', text: 'Subtract the count below the lower bound to get a range.' },
    { name: 'Leading zeros', text: 'Keep the started flag so leading zeros do not add to the sum.' },
  ],
  patterns: [
    { name: 'Tight bound', text: 'A tight flag keeps the prefix equal to the bound, while free digits go to nine.' },
    { name: 'Memoize state', text: 'Caching on position, sum, product and flags avoids repeated work.' },
  ],
};
