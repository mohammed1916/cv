// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the best-pair scan with a gcd test: for each value, look at the best earlier value that is coprime with it.

const SIMILAR = [
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd of values in an array' },
  { number: 2344, title: 'Minimum Deletions to Make Array Divisible', relation: 'similar_to', pattern: 'divisibility test over values' },
];

const CODE = `from math import gcd

def max_score_coprime(nums, score):
    best = float("-inf")
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if gcd(nums[i], nums[j]) == 1:
                best = max(best, score(i, j))
    return best
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Coprime pairs',
  templateName: 'coprime-best-pair',
  title: 'Maximum score with a co-prime element',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair test', text: 'Change the gcd test to divisibility or a shared factor test.' },
    { name: 'Score', text: 'Replace the score function with the task rule.' },
    { name: 'Single element', text: 'For one chosen element, test each value against the required partner.' },
  ],
  patterns: [
    { name: 'Pair scan', text: 'Check all pairs when the input is small.' },
    { name: 'gcd test', text: 'Two numbers are coprime exactly when their gcd is one.' },
    { name: 'Best so far', text: 'Keep the maximum score among valid pairs.' },
  ],
};
