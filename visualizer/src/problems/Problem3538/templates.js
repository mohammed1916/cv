// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a DP over the kept sign and the number of merges so far, choosing the cheapest set of merges.

const SIMILAR = [
  { number: 1494, title: 'Parallel Courses II', relation: 'similar_to', pattern: 'DP over a state that counts operations used' },
  { number: 1547, title: 'Minimum Cost to Cut a Stick', relation: 'similar_to', pattern: 'DP over ranges with a cost per choice' },
];

const CODE = `from functools import lru_cache

def min_merge_time(signs, costs, k):
    n = len(signs)

    @lru_cache(maxsize=None)
    def best(i, prev, merges):
        if i == n:
            return 0 if merges == k else float("inf")
        result = float("inf")
        # keep the sign at i
        if prev is None or signs[i] != prev:
            result = min(result, costs[i] + best(i + 1, signs[i], merges))
        # merge it into the previous kept sign
        if prev is not None and merges < k:
            result = min(result, best(i + 1, prev, merges + 1))
        return result

    return best(0, None, 0)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'DP over kept sign and merges',
  templateName: 'sign-merge-dp',
  title: 'Cheapest set of merges by sign state',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Merge budget', text: 'Change the merge budget to match the required count.' },
    { name: 'Cost', text: 'Change the kept cost when merging adds or removes a cost.' },
    { name: 'Sign rule', text: 'Change the sign test when a different pattern can be merged.' },
  ],
  patterns: [
    { name: 'State by last kept', text: 'The state keeps the last kept sign and the merges used.' },
    { name: 'Keep or merge', text: 'Each step either keeps the item or merges it into the last kept item.' },
  ],
};
