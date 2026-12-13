// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is horizontal scanning: walk down the first string one column at a time and stop at the first mismatch.

const SIMILAR = [
  { number: 3043, title: 'Find the Length of the Longest Common Prefix', relation: 'variation_of', pattern: 'the same prefix idea, but over numbers stored as digit strings, using a trie or a set of prefixes' },
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'store strings by shared prefix so each prefix check walks only the characters it needs' },
  { number: 2416, title: 'Sum of Prefix Scores of Strings', relation: 'similar_to', pattern: 'count how many words share each prefix, then sum those counts per word' },
];

const CODE = `def longestCommonPrefix(strs):
    if not strs:
        return ""
    for col in range(len(strs[0])):
        ch = strs[0][col]
        for row in range(1, len(strs)):
            if col == len(strs[row]) or strs[row][col] != ch:
                return strs[0][:col]
    return strs[0]
`;

export const template = {
  category: 'Strings',
  pattern: 'Horizontal scanning',
  templateName: 'column-by-column-scan',
  title: 'Longest common prefix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reference string', text: 'The candidate comes from the first string. Any string can serve, but the shortest one bounds the scan sooner.' },
    { name: 'Stop rule', text: 'Stop at the first column where a string is too short or holds a different character.' },
    { name: 'Empty input', text: 'With no strings the answer is the empty string, so the guard returns before any scan.' },
  ],
  patterns: [
    { name: 'Column first, then rows', text: 'Each column is checked against every other string before it joins the prefix, so a mismatch ends the work at once.' },
    { name: 'Length check before indexing', text: 'A string that ends at this column has no character there, so the length test comes first.' },
    { name: 'Prefix is a slice', text: 'The answer is always a prefix of strs[0], so returning a slice up to the stop column is enough.' },
  ],
};
