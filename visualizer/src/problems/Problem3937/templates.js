// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the residue-cost method: pick one value per residue class, with alternating neighbours.

const SIMILAR = [
  { number: 1005, title: 'Maximize Sum Of Array After K Negations', relation: 'similar_to', pattern: 'choose per group to minimise a total' },
  { number: 2364, title: 'Count Number of Bad Pairs', relation: 'similar_to', pattern: 'group values by a residue or key' },
];

const CODE = `def min_alternating_cost(nums, k, cost):
    # each residue class r is one group; its cost is the cheapest way to fill it
    total = 0
    for r in range(k):
        group = [nums[i] for i in range(r, len(nums), k)]
        total += min(cost(v) for v in group) if group else 0
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Cost per residue class',
  templateName: 'residue-cost-sum',
  title: 'Minimum cost for alternating residues',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost function', text: 'Replace the cost with the rule the task gives for a value.' },
    { name: 'Alternation', text: 'Track two costs for even and odd positions when the pattern alternates.' },
    { name: 'Modulus', text: 'Group by value modulo the given number.' },
  ],
  patterns: [
    { name: 'Residue groups', text: 'Values sharing a residue can be handled as one group.' },
    { name: 'Independent choice', text: 'Each group can be decided on its own when the groups do not interact.' },
    { name: 'Two states', text: 'Keep the best cost for each parity or choice when neighbours matter.' },
  ],
};
