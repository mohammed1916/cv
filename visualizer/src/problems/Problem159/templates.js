// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window with a limit on distinct keys: grow on the right, shrink on the left until the limit holds.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'variation_of', pattern: 'sliding window that shrinks while a repeated letter is inside' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'variation_of', pattern: 'the same window with the limit set to k instead of two' },
  { number: 424, title: 'Longest Repeating Character Replacement', relation: 'similar_to', pattern: 'shrink the window when a condition on the counts fails' },
];

const CODE = `class Solution:
    def lengthOfLongestSubstringTwoDistinct(self, s: str) -> int:
        counts = {}
        left = 0
        best = 0
        for right, ch in enumerate(s):
            counts[ch] = counts.get(ch, 0) + 1
            while len(counts) > 2:
                out = s[left]
                counts[out] -= 1
                if counts[out] == 0:
                    del counts[out]
                left += 1
            best = max(best, right - left + 1)
        return best
`;

export const template = {
  category: 'Sliding window',
  pattern: 'Window with at most k distinct keys',
  templateName: 'window-with-distinct-limit',
  title: 'Longest substring with at most two distinct characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Different limit', text: 'Change the number of allowed distinct letters; only the shrink condition changes.' },
    { name: 'Repeats instead of distinct', text: 'Shrink while a count exceeds one, which turns the window into a no-repeat window.' },
    { name: 'Count of letters', text: 'Keep the window length but record the number of letters with a non-zero count in a separate value.' },
  ],
  patterns: [
    { name: 'Grow, then repair', text: 'The right edge always advances; the left edge moves only when the window breaks the rule.' },
    { name: 'Counts decide the rule', text: 'A map of letter counts lets the window know how many distinct letters it holds, without scanning it.' },
  ],
};
