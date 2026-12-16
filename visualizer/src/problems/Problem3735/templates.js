// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template compares the candidate strings from one prefix reversal and one suffix reversal, then keeps the smallest.

const SIMILAR = [
  { number: 541, title: 'Reverse String II', relation: 'similar_to', pattern: 'reverse fixed blocks of a string' },
  { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'reverse parts of a string and compare' },
];

const CODE = `def smallest_after_one_reverse(s):
    best = s
    n = len(s)
    for i in range(1, n + 1):
        prefix_reversed = s[:i][::-1] + s[i:]    # reverse the first i characters
        suffix_start = n - i
        suffix_reversed = s[:suffix_start] + s[suffix_start:][::-1]   # reverse the last i characters
        best = min(best, prefix_reversed, suffix_reversed)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Reversal candidates, keep the minimum',
  templateName: 'reversal-candidates-ii',
  title: 'Lexicographically smallest string after reverse II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length cap', text: 'Limit the reversal length when the statement bounds it.' },
    { name: 'Candidate set', text: 'Change the candidate set when only one end may be reversed.' },
  ],
  patterns: [
    { name: 'Enumerate candidates', text: 'The answer is one of a small set of strings, so each is built and compared.' },
    { name: 'Minimum of strings', text: 'Python compares strings lexicographically, so min gives the answer directly.' },
  ],
};
