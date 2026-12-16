// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build a palindrome table, then extend the best count one end position at a time.

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindrome table by length' },
  { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'count palindromes by centre' },
  { number: 1745, title: 'Palindrome Partitioning IV', relation: 'similar_to', pattern: 'palindrome checks for cuts' },
];

const CODE = `pal = palindrome_table(s)
best = [0] * (n + 1)                   # best[i] = most pieces in the first i letters
for end in range(1, n + 1):
    best[end] = best[end - 1]
    for start in range(end - k + 1):
        if pal[start][end - 1]:
            best[end] = max(best[end], best[start] + 1)
return best[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Palindrome table, then greedy count',
  templateName: 'palindrome-table-count',
  title: 'Maximum Number of Non-overlapping Palindrome Substrings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Minimum length', text: 'Only palindromes of at least k letters count.' },
    { name: 'No piece', text: 'An empty answer is zero.' },
    { name: 'String size', text: 'A short string keeps the table small.' },
  ],
  patterns: [
    { name: 'Palindrome table', text: 'Each substring is checked once from the inside out.' },
    { name: 'Prefix best', text: 'The best count up to each end extends from earlier ends.' },
    { name: 'Length bound', text: 'Short palindromes are skipped by the rule.' },
  ],
};
