// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is counting subsequences by their middle value using prefix and suffix counts.

const SIMILAR = [
  { number: 1395, title: 'Count Number of Teams', relation: 'similar_to', pattern: 'fix the middle element and count the sides on each end' },
  { number: 2262, title: 'Total Appeal of A String', relation: 'similar_to', pattern: 'count contributions per position using the last occurrence' },
];

const CODE = `from collections import Counter

def count_with_middle_mode(nums, MOD=10**9 + 7):
    # Fix the middle index, count how many left and right picks give it a strict lead.
    n = len(nums)
    total = 0
    for m in range(2, n - 2):
        left = Counter(nums[:m])
        right = Counter(nums[m + 1:])
        # tuples are counted by frequency pattern, not by listing picks
        total = (total + pick_count(left, right, nums[m])) % MOD
    return total
`;

export const template = {
  category: 'Counting',
  pattern: 'Fix the middle, count the sides',
  templateName: 'middle-fixed-count',
  title: 'Count subsequences with a unique middle mode',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Subsequence length', text: 'Change the middle offsets to match the required length.' },
    { name: 'Mode rule', text: 'Change the strict-lead test to match a tie or minimum-frequency rule.' },
    { name: 'Modulus', text: 'Keep the modulo in every addition so large counts stay in range.' },
  ],
  patterns: [
    { name: 'Fix the middle', text: 'Choosing the middle first splits the rest into independent left and right counts.' },
    { name: 'Count, do not list', text: 'Frequency tables replace listing the picks, which is required for large inputs.' },
  ],
};
