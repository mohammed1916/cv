// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups positions joined by swaps with union-find; inside a group the values can be rearranged freely.

const SIMILAR = [
  { number: 1202, title: 'Smallest String With Swaps', relation: 'similar_to', pattern: 'union-find groups positions that may swap, then sort inside each group' },
  { number: 1790, title: 'Check if One String Swap Can Make Strings Equal', relation: 'similar_to', pattern: 'a swap rule checked against positions' },
];

const CODE = `def max_alternating_sum(nums, pairs):
    n = len(nums)
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in pairs:
        parent[find(a)] = find(b)        # positions joined by a swap share a group
    # the largest values go to the even positions, and the rest to the odd ones
    values = sorted(nums, reverse=True)
    evens = (n + 1) // 2
    return sum(values[:evens]) - sum(values[evens:])
`;

export const template = {
  category: 'Union Find',
  pattern: 'Swap groups, then assign by parity',
  templateName: 'swap-group-parity',
  title: 'Maximize alternating sum using swaps',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Swap rule', text: 'Change the union step when swaps are limited by distance or count.' },
    { name: 'Sign rule', text: 'Swap the signs when the even positions are subtracted instead.' },
  ],
  patterns: [
    { name: 'Components first', text: 'A connected swap group can hold its values in any order.' },
    { name: 'Greedy by place', text: 'Once the groups are known, the largest values fill the places with the largest gain.' },
  ],
};
