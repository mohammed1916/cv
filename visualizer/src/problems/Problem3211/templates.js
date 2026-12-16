// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build binary strings bit by bit with backtracking, skipping any zero that would sit next to another zero.

const SIMILAR = [
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'build choices with backtracking' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'backtracking with a validity rule' },
  { number: 17, title: 'Letter Combinations of a Phone Number', relation: 'similar_to', pattern: 'build strings one position at a time' },
];

const CODE = `def build(prefix):
    if len(prefix) == n:
        out.append(prefix)
        return
    for bit in '01':
        if bit == '0' and prefix.endswith('0'):
            continue                # two adjacent zeros are not allowed
        build(prefix + bit)
build('')
return out
`;

export const template = {
  category: 'String',
  pattern: 'Backtracking with a forbidden pair',
  templateName: 'backtrack-no-zero-pair',
  title: 'Generate Binary Strings Without Adjacent Zeros',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length', text: 'Change n to change the string length.' },
    { name: 'Forbidden pair', text: 'The rule forbids two adjacent zeros.' },
    { name: 'Output order', text: 'Build in a fixed order to keep output stable.' },
  ],
  patterns: [
    { name: 'Build bit by bit', text: 'Each step adds one digit.' },
    { name: 'Prune early', text: 'A forbidden pair is skipped before it is built.' },
    { name: 'Recursion', text: 'The same function fills every position.' },
  ],
};
