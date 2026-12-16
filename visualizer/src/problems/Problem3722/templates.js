// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries every prefix reversal and every suffix reversal, then keeps the smallest string.

const SIMILAR = [
  { number: 541, title: 'Reverse String II', relation: 'similar_to', pattern: 'reverse fixed blocks of a string' },
  { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'reverse parts of a string and compare' },
];

const CODE = `def smallest_after_reverse(s):
    best = s
    for i in range(1, len(s) + 1):
        prefix_reversed = s[:i][::-1] + s[i:]    # reverse one prefix
        suffix_reversed = s[:-i][::-1] + s[-i:] if i < len(s) else s[::-1]
        best = min(best, prefix_reversed, suffix_reversed)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Try each reversal, keep the minimum',
  templateName: 'reversal-candidates',
  title: 'Lexicographically smallest string after reverse',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reversal set', text: 'Change the candidate set when only one end may be reversed.' },
    { name: 'Length', text: 'Compare with a shorter prefix only when the statement limits the length.' },
  ],
  patterns: [
    { name: 'Enumerate candidates', text: 'The answer is one of a small set of strings, so each is built and compared.' },
    { name: 'Minimum of strings', text: 'Python compares strings lexicographically, so min gives the answer directly.' },
  ],
};
