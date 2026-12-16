// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted chain DP: after sorting, keep the longest run of values that each fit one step above the last.

const SIMILAR = [
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'chains of values that differ by one step' },
];

const CODE = `def max_consecutive(nums):
    values = sorted(nums)
    best = {}                        # best chain length ending at each value
    for v in values:
        best_here = 0
        for w in (v - 1, v):         # v may stay the same or step up from v - 1
            best_here = max(best_here, best.get(w, 0) + 1)
        best[v] = max(best.get(v, 0), best_here)
    return max(best.values())
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Sorted chain with a step limit',
  templateName: 'sorted-chain-step',
  title: 'Maximize consecutive elements after modification',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step size', text: 'Change the allowed difference between neighbours in the chain.' },
    { name: 'Modification', text: 'Let each value cover a range when a modification can change it by a bound.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting lets each value only look back at nearby values.' },
    { name: 'Best per value', text: 'Store the longest chain that ends at each value.' },
  ],
};
