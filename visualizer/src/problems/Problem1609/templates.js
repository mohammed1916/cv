// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Walk the tree level by level and check the parity and order rule for each level.

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'variation_of', pattern: 'visit one level at a time' },
  { number: 515, title: 'Find Largest Value in Each Tree Row', relation: 'similar_to', pattern: 'level by level scan with one value per row' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'depth recorded while walking levels' },
];

const CODE = `level, depth = [root], 0
while level:
    values = [node.val for node in level]
    if depth % 2 == 0:
        ok = all(odd and increasing(values))     # even level: odd values, strictly increasing
    else:
        ok = all(even and decreasing(values))    # odd level: even values, strictly decreasing
    if not ok: return False
    level = [c for node in level for c in (node.left, node.right) if c]
    depth += 1
return True
`;

export const template = {
  category: 'Tree',
  pattern: 'Level-order parity check',
  templateName: 'level-order-parity',
  title: 'Even Odd Tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Level rule', text: 'Swap the parity and the direction rule for a different tree puzzle.' },
    { name: 'Empty children', text: 'Skip missing children rather than checking them.' },
    { name: 'Single node', text: 'A root alone satisfies the rule at depth zero.' },
  ],
  patterns: [
    { name: 'Level-by-level walk', text: 'The rule compares values only inside one depth.' },
    { name: 'Strict order', text: 'Equal neighbours fail, so compare with strict inequality.' },
    { name: 'Early exit', text: 'Stop at the first failing level.' },
  ],
};
