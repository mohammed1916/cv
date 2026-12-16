// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts numbers in a range by digit DP, tracking the balance of digits as it goes.

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count numbers up to a bound with digit positions and a tight flag' },
  { number: 902, title: 'Numbers At Most N Given Digit Set', relation: 'similar_to', pattern: 'digit by digit counting against an upper bound' },
];

const CODE = `from functools import lru_cache

def count_upto(n):
    digits = str(n)

    @lru_cache(maxsize=None)
    def go(pos, tight, balance):
        if pos == len(digits):
            return 1 if balance == 0 else 0
        limit = int(digits[pos]) if tight else 9
        total = 0
        for d in range(limit + 1):
            total += go(pos + 1, tight and d == limit, balance + (1 if d % 2 == 0 else -1))
        return total

    return go(0, True, 0)

def count_balanced(lo, hi):
    return count_upto(hi) - count_upto(lo - 1)
`;

export const template = {
  category: 'Digit DP',
  pattern: 'Count by digit prefix',
  templateName: 'digit-dp-range-count',
  title: 'Number of balanced integers in a range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'Change the balance update to the digit property the statement defines.' },
    { name: 'Leading zeros', text: 'Handle the leading-zero rule when the statement treats numbers differently.' },
  ],
  patterns: [
    { name: 'Tight flag', text: 'The tight flag stops the walk once a prefix is below the bound.' },
    { name: 'Range by difference', text: 'A range count is the count up to the high end minus the count up to the low end minus one.' },
  ],
};
