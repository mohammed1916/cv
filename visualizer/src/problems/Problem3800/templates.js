// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses prefix costs over the mismatch positions so each choice of cut is evaluated in constant time.

const SIMILAR = [
  { number: 1653, title: 'Minimum Deletions to Make String Balanced', relation: 'similar_to', pattern: 'prefix costs over a split point, then take the cheapest split' },
  { number: 1347, title: 'Minimum Number of Steps to Make Two Strings Anagram', relation: 'similar_to', pattern: 'count the mismatches between two strings' },
];

const CODE = `def min_cost_equal(a, b, flip_cost, swap_cost):
    diff = [i for i in range(len(a)) if a[i] != b[i]]
    cost = 0
    i = 0
    while i < len(diff):
        if i + 1 < len(diff) and diff[i + 1] == diff[i] + 1 and swap_cost < 2 * flip_cost:
            cost += swap_cost        # two adjacent mismatches fixed by one swap
            i += 2
        else:
            cost += flip_cost
            i += 1
    return cost
`;

export const template = {
  category: 'Greedy',
  pattern: 'Mismatch positions',
  templateName: 'mismatch-pair-cost',
  title: 'Minimum cost to make two binary strings equal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation costs', text: 'Compare the swap and flip costs, and use the cheaper operation per pair.' },
    { name: 'Allowed moves', text: 'If other operations are allowed, add their cost to the mismatch choice.' },
  ],
  patterns: [
    { name: 'Mismatch list', text: 'Only the positions where the strings differ need an operation.' },
    { name: 'Pair or single', text: 'Adjacent mismatches can share one cheaper move when the costs allow it.' },
  ],
};
