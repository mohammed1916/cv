// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Match t greedily inside s with one pointer; the unmatched tail of t is what must be appended.

const SIMILAR = [
  { number: 392, title: 'Is Subsequence', relation: 'variation_of', pattern: 'two pointers match in order' },
  { number: 1055, title: 'Shortest Way to Form String', relation: 'similar_to', pattern: 'greedy matches over a target' },
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'greedy pointer matching' },
];

const CODE = `j = 0
for ch in s:
    if j < len(t) and ch == t[j]:
        j += 1
return len(t) - j
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Greedy subsequence match',
  templateName: 'greedy-subsequence',
  title: 'Append Characters to String to Make Subsequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Match order', text: 'Letters must appear in order, not adjacent.' },
    { name: 'Empty suffix', text: 'If t fully matches, nothing is appended.' },
    { name: 'Alphabet', text: 'Only lowercase letters appear.' },
  ],
  patterns: [
    { name: 'Greedy scan', text: 'Matching each letter as early as possible is optimal.' },
    { name: 'Leftover count', text: 'Unmatched letters of t are the length to append.' },
    { name: 'One pass', text: 'Each string is read once.' },
  ],
};
