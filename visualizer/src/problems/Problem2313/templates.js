// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-cost tree DP: each node stores the fewest flips to make it false and to make it true.

const SIMILAR = [
  { number: 2331, title: 'Evaluate Boolean Binary Tree', relation: 'variation_of', pattern: 'evaluate bottom-up, combining the two child results with the node operator' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'return one value per node from its children in a single post-order walk' },
];

const CODE = `def min_flips(node, want):
    # returns (cost to make this subtree false, cost to make it true)
    val = node["val"]
    if val in (0, 1):
        return (1, 0) if val == 1 else (0, 1)   # a leaf flips for a single cost
    if val == 5:                                # NOT swaps the two costs
        f, t = min_flips(node["left"], want)
        return (t, f)
    lf, lt = min_flips(node["left"], want)
    rf, rt = min_flips(node["right"], want)
    if val == 2:                                # OR
        return (lf + rf, min(lt + rt, lt + rf, lf + rt))
    if val == 3:                                # AND
        return (min(lf + rf, lf + rt, lt + rf), lt + rt)
    return (min(lf + rf, lt + rt), min(lt + rf, lf + rt))   # XOR
`;

export const template = {
  category: 'Trees',
  pattern: 'Two costs per node, combined bottom-up',
  templateName: 'two-cost-tree-dp',
  title: 'Fewest flips so a boolean expression tree gives a target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operators', text: 'Add or change a rule for each operator, using the same pair of costs.' },
    { name: 'Target value', text: 'Read the cost pair for the wanted value at the root.' },
    { name: 'Node limit', text: 'The recursion depth grows with the tree height, so deep trees need an explicit stack.' },
  ],
  patterns: [
    { name: 'Track both outcomes', text: 'Each subtree is summarised by the cost of each possible result.' },
    { name: 'Operator decides the rule', text: 'OR, AND and XOR combine the two child costs in different ways.' },
    { name: 'NOT swaps', text: 'A negation exchanges the two costs without any flip.' },
  ],
};
