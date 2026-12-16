// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window with a count per character, moving the left edge when the window breaks the rule.

export const template = {
  category: 'Sliding Window',
  pattern: 'Two pointers with a running count',
  templateName: 'k-constraint-window',
  title: 'Count substrings that satisfy K-constraint II',
  similarProblems: [
    { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'variation_of', pattern: 'shrink the left edge while the window is invalid' },
    { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window with a limit on one symbol' },
  ],
  code: `def count_k_constrained(s, k):
    # a substring is valid when at most k zeros or at most k ones appear
    total = 0
    left = 0
    zeros = ones = 0
    for right, ch in enumerate(s):
        zeros += ch == "0"
        ones += ch == "1"
        while zeros > k and ones > k:
            zeros -= s[left] == "0"
            ones -= s[left] == "1"
            left += 1
        total += right - left + 1
    return total
`,
  commonChanges: [
    { name: 'Limit', text: 'Change k in the window test; the shrink step stays the same.' },
    { name: 'Symbols', text: 'Track more symbols by adding counters and extending the test.' },
  ],
  patterns: [
    { name: 'Valid window count', text: 'For each right end, add the number of valid starts at once.' },
  ],
};
