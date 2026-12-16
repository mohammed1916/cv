// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is counting substrings by divisibility, using a prefix residue per end digit.

const SIMILAR = [
  { number: 523, title: 'Continuous Subarray Sum', relation: 'similar_to', pattern: 'prefix remainders, counted with a map' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sums counted with a map' },
];

const CODE = `from collections import Counter

def count_divisible_substrings(s):
    total = 0
    for end in range(len(s)):
        d = int(s[end])
        if d == 0:
            continue
        # count starts whose substring value is divisible by d
        seen = Counter()
        value = 0
        for start in range(end, -1, -1):
            value += int(s[start]) * (10 ** (end - start))
            if value % d == 0:
                total += 1
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Count by divisibility per end digit',
  templateName: 'divisibility-per-end',
  title: 'Count substrings divisible by their last digit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Divisor rule', text: 'Change the divisor test for each end digit when the rule differs.' },
    { name: 'Remainder state', text: 'Track remainders instead of full values to keep the numbers small.' },
    { name: 'Zero digit', text: 'Handle a zero end digit separately, since no number is divisible by zero.' },
  ],
  patterns: [
    { name: 'Per end digit', text: 'The check depends only on the last digit, so each end is handled once.' },
    { name: 'Residue shortcuts', text: 'Digit sums and the last digits give shortcuts for some divisors.' },
  ],
};
