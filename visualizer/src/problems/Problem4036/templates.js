// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy string build: at each step, take the pair operation that makes the string largest.

const SIMILAR = [
  { number: 1663, title: 'Smallest String With A Given Numeric Value', relation: 'similar_to', pattern: 'build a string greedily from the back' },
  { number: 1541, title: 'Minimum Insertions to Balance a Parentheses String', relation: 'similar_to', pattern: 'greedy choices over characters' },
];

const CODE = `def lexmax_after_pairs(s, pairs):
    chars = list(s)
    for a, b in pairs:
        for i in range(len(chars)):
            if chars[i] == a:
                chars[i] = b
    return "".join(chars)
`;

export const template = {
  category: 'Strings',
  pattern: 'Pair replacement',
  templateName: 'pair-replace-greedy',
  title: 'Lexicographically largest string after pair transformations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rule', text: 'Change the replacement that each pair applies.' },
    { name: 'Order', text: 'Apply the pairs in the order the task gives.' },
    { name: 'Choice', text: 'Choose which pair to apply when several are possible.' },
  ],
  patterns: [
    { name: 'Replace in place', text: 'Each pair rewrites matching characters.' },
    { name: 'Greedy choice', text: 'Pick the change that gives the largest string.' },
    { name: 'Order matters', text: 'Later pairs see the result of earlier ones.' },
  ],
};
