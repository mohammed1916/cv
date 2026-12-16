// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a pair count by last digit: group values by their first and last digit, then count coprime pairs.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'count pairs with a lookup over earlier values' },
  { number: 2344, title: 'Minimum Deletions to Make Array Divisible', relation: 'similar_to', pattern: 'gcd over values to decide a pair property' },
];

const CODE = `from math import gcd

def count_beautiful_pairs(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            first = int(str(nums[i])[0])
            last = nums[j] % 10
            if gcd(first, last) == 1:
                count += 1
    return count
`;

export const template = {
  category: 'Math',
  pattern: 'Coprime digit pairs',
  templateName: 'coprime-digit-pairs',
  title: 'Number of beautiful pairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit choice', text: 'Change which digit of each value is compared, such as the first or the last.' },
    { name: 'Pair rule', text: 'Change the test from coprime to another gcd or divisibility rule.' },
  ],
  patterns: [
    { name: 'Digit pairs', text: 'Each pair depends only on one digit from each value.' },
    { name: 'Precomputed frequency', text: 'Count values by digit to avoid the nested loop when the range is small.' },
  ],
};
