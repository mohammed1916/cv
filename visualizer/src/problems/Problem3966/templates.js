// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit-walk count: count numbers up to a bound by walking the digits with a tight flag.

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count digit occurrences up to a bound' },
  { number: 357, title: 'Count Numbers with Unique Digits', relation: 'similar_to', pattern: 'digit walk with a used-digit state' },
];

const CODE = `from functools import lru_cache

def count_good_in_range(l, r, is_good):
    def count_up_to(x):
        digits = str(x)
        @lru_cache(None)
        def walk(pos, tight, state):
            if pos == len(digits):
                return 1 if is_good(state) else 0
            limit = int(digits[pos]) if tight else 9
            total = 0
            for d in range(limit + 1):
                total += walk(pos + 1, tight and d == limit, state + (d,))
            return total
        return walk(0, True, ())
    return count_up_to(r) - count_up_to(l - 1)
`;

export const template = {
  category: 'Digit DP',
  pattern: 'Digit walk with a tight flag',
  templateName: 'digit-walk-count',
  title: 'Count good integers in a range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Good rule', text: 'Change the is_good test and the state kept for each prefix.' },
    { name: 'State', text: 'Store only the counts needed for the rule to keep the state small.' },
    { name: 'Leading zeros', text: 'Handle the leading zero case when the rule depends on digit count.' },
  ],
  patterns: [
    { name: 'Tight flag', text: 'The tight flag tracks whether the prefix still matches the bound.' },
    { name: 'Memoised walk', text: 'Cache the walk on position, tight flag and state.' },
    { name: 'Subtract prefix', text: 'Answer a range as count up to r minus count up to l minus one.' },
  ],
};
