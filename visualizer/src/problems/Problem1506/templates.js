// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the cancelling-sum trick: XOR every value and every child reference, and the one left over is the root.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'walk a tree once and combine per-node information' },
  { number: 429, title: 'N-ary Tree Level Order Traversal', relation: 'similar_to', pattern: 'visit a generic tree through a children list' },
];

const CODE = `def find_root(vals, children):
    acc = 0
    for v, kids in zip(vals, children):
        acc ^= v                  # every node value is seen once here
        for c in kids:
            acc ^= c              # every child is seen once as a reference
    # each non-root node is XORed twice (as a value and as a child), so only the root survives
    return vals.index(acc)
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Cancel repeated values with XOR',
  templateName: 'xor-cancel-root',
  title: 'Find the one node that is never a child',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Identity of the answer', text: 'If the answer is a reference rather than a value, track the reference instead.' },
    { name: 'Alternative count', text: 'A hash set of child references also finds the root, at the cost of extra memory.' },
    { name: 'Value range', text: 'XOR works for any integers, so the value cap does not change the method.' },
  ],
  patterns: [
    { name: 'Pairs cancel', text: 'A value counted twice disappears under XOR, which exposes the one that appears once.' },
    { name: 'One pass over the input', text: 'The whole answer comes from a single scan of values and children.' },
    { name: 'Map back to an index', text: 'Once the value is known, the index comes from a simple lookup.' },
  ],
};
