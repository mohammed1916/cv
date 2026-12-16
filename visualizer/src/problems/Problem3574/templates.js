// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running set of (gcd, doublings used) pairs for each right end, keeping the best length times gcd.

const SIMILAR = [
  { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'track the set of gcd values that end at each position' },
  { number: 978, title: 'Longest Turbulent Subarray', relation: 'similar_to', pattern: 'track a running state per end position' },
];

const CODE = `from math import gcd

def max_gcd_score(nums, k):
    best = 0
    for start in range(len(nums)):
        states = {}
        for end in range(start, len(nums)):
            new_states = {}
            for (g, used), _ in states.items():
                new_states[(gcd(g, nums[end]), used)] = True
            new_states[(nums[end], 0)] = True
            states = new_states
            for g, used in states:
                if used <= k:
                    best = max(best, (end - start + 1) * g)
    return best
`;

export const template = {
  category: 'Array',
  pattern: 'Running gcd states per subarray',
  templateName: 'running-gcd-states',
  title: 'Best length times gcd over subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation budget', text: 'Change the used count when the budget rule differs.' },
    { name: 'Score', text: 'Change the score when length and gcd combine differently.' },
    { name: 'Size', text: 'Prune states that cannot beat the current best when the input is large.' },
  ],
  patterns: [
    { name: 'State set per end', text: 'The distinct gcd values that end at each index are kept.' },
    { name: 'Score per state', text: 'Each state turns into a score with the subarray length.' },
  ],
};
