// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Slide a window to the right and move its left edge past every forbidden string that ends at the current letter.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window with a left edge' },
  { number: 1544, title: 'Make The String Great', relation: 'similar_to', pattern: 'stack of letters' },
  { number: 3299, title: 'Count Substrings That Can Be Rearranged', relation: 'similar_to', pattern: 'window on string letters' },
];

const CODE = `best = 0
left = 0
for right in range(len(word)):
    for f in forbidden_ending_at(right):
        left = max(left, right - len(f) + 1 + 1)   # move past the forbidden start
    best = max(best, right - left + 1)
return best
`;

export const template = {
  category: 'String',
  pattern: 'Sliding window with forbidden endings',
  templateName: 'sliding-forbidden-window',
  title: 'Length of the Longest Valid Substring',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Forbidden list', text: 'Change the strings to change the rule.' },
    { name: 'Length', text: 'Forbidden strings can be long, so each check is a substring test.' },
    { name: 'Empty window', text: 'The window can shrink to zero.' },
  ],
  patterns: [
    { name: 'Sliding window', text: 'The left edge only moves right.' },
    { name: 'Forbidden ends', text: 'Each letter checks the strings ending there.' },
    { name: 'Best length', text: 'The widest valid window is the answer.' },
  ],
};
