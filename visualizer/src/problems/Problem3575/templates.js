// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree DP that merges child tables of digit masks, keeping only disjoint pairs.

const SIMILAR = [
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'tree DP that combines child results' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'a tree walk that combines child values' },
];

const CODE = `def merge_masks(a, b):
    # a and b map a digit mask to the best score; keep only disjoint pairs
    out = {}
    for ma, sa in a.items():
        for mb, sb in b.items():
            if ma & mb == 0:
                out[ma | mb] = max(out.get(ma | mb, float("-inf")), sa + sb)
    return out

def best_subtree_score(children, digits, node=0):
    table = {1 << digits[node]: digits[node]}
    for child in children.get(node, []):
        table = merge_masks(table, best_subtree_score_table(children, digits, child))
    return table
`;

export const template = {
  category: 'Tree',
  pattern: 'Tree DP over bitmask tables',
  templateName: 'tree-mask-table-merge',
  title: 'Best score for a subtree with disjoint digit sets',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score', text: 'Change the value stored for each mask when the score rule differs.' },
    { name: 'Merge rule', text: 'Change the disjointness test when overlaps are allowed.' },
    { name: 'Root', text: 'Change the root when the answer is needed for a different node.' },
  ],
  patterns: [
    { name: 'Table per node', text: 'Each node stores a table from mask to best score.' },
    { name: 'Disjoint merge', text: 'Child tables merge only when their masks share no bit.' },
  ],
};
