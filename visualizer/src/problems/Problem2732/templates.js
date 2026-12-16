// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// With at most five columns, a good subset is either one all-zero row or two rows that share no column.

const SIMILAR = [
  { number: 318, title: 'Maximum Product of Word Lengths', relation: 'similar_to', pattern: 'bitmasks, and a pair is valid when the masks share no bit' },
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'enumerate subsets with masks' },
  { number: 1601, title: 'Maximum Number of Achievable Transfer Requests', relation: 'similar_to', pattern: 'enumerate subsets to check a rule' },
];

const CODE = `masks = [row_mask(r) for r in matrix]
for i, a in enumerate(masks):
    if a == 0: return [i]                   # one all-zero row is good alone
for i in range(len(masks)):
    for j in range(i + 1, len(masks)):
        if masks[i] & masks[j] == 0:
            return [i, j]                   # two rows with no shared column
return []
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Row masks and a small search',
  templateName: 'row-mask-subset',
  title: 'Find a Good Subset of the Matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Columns', text: 'Few columns keep the masks small.' },
    { name: 'Good subset', text: 'A zero row or two disjoint rows are enough.' },
    { name: 'Empty answer', text: 'No good subset returns an empty list.' },
  ],
  patterns: [
    { name: 'Masks', text: 'Each row becomes a bit set.' },
    { name: 'Disjoint pair', text: 'Two masks with no overlap give a good subset.' },
    { name: 'Small search', text: 'Pairs are enough when columns are few.' },
  ],
};
