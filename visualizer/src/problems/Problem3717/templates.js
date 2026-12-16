// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a left-to-right DP: each element must become a multiple of the one before it, and the cheapest value chain is kept.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best chain ending at each index, built left to right' },
  { number: 746, title: 'Min Cost Climbing Stairs', relation: 'similar_to', pattern: 'cheapest cost to reach each position' },
];

const CODE = `def min_operations_beautiful(nums):
    # best[v]: fewest operations so far when the current value ends at v
    best = {nums[0]: 0}
    for x in nums[1:]:
        nxt = {}
        for prev_value, cost in best.items():
            # raise x to the smallest multiple of prev_value that is at least x
            target = -(-x // prev_value) * prev_value if prev_value else x
            step = target - x
            if target not in nxt or cost + step < nxt[target]:
                nxt[target] = cost + step
        best = nxt
    return min(best.values())
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Chain DP over current value',
  templateName: 'multiple-chain-dp',
  title: 'Minimum operations to make the array beautiful',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the cost of a raise when an operation changes by a different amount.' },
    { name: 'Divisor', text: 'Change the multiple rule when each element must divide the next instead.' },
  ],
  patterns: [
    { name: 'State is the value', text: 'The only thing the next element needs is the value chosen for the previous one.' },
    { name: 'Keep the cheapest', text: 'For each value, only the cheapest way to reach it is kept.' },
  ],
};
