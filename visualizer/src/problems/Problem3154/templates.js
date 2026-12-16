// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the step DP: count the ways to reach a target position with moves that change by a power of two.

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'count ways to reach a position with step rules' },
];

const CODE = `from functools import lru_cache

def ways_to_reach(k):
    @lru_cache(maxsize=None)
    def go(pos, jump, back):
        ways = 0
        if pos == k:
            ways += 1
        if pos > k + 1:
            return 0
        if pos - 1 > 0 and not back:           # step down once, at most one time in a row
            ways += go(pos - 1, jump, True)
        ways += go(pos + (1 << jump), jump + 1, False)
        return ways
    return go(1, 0, False)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Memoised count of step paths',
  templateName: 'memo-step-count',
  title: 'Find number of ways to reach the k-th stair',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step rule', text: 'Change the jump and step-back rules to the statement.' },
    { name: 'Bounds', text: 'Change the stop test when positions can go past the target.' },
  ],
  patterns: [
    { name: 'Memoised states', text: 'The state is the position with the jump size and a flag.' },
    { name: 'Count paths', text: 'Each reachable path to the target adds one way.' },
  ],
};
