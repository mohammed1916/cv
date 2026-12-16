// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "count paths to a step with memoised states" },
  { number: 1155, title: "Number of Dice Rolls With Target Sum", relation: "similar_to", pattern: "memoised count over a small state tuple" },
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "count ways to reach a target with move rules" },
];

const CODE = `from functools import lru_cache

def ways_to_reach(k):
    @lru_cache(maxsize=None)
    def go(pos, jump, back):
        if pos > k + 1:
            return 0
        ways = 1 if pos == k else 0
        if pos > 0 and not back:               # step down one, never twice in a row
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
    { name: "Back-step rule", text: "Change how many back steps may follow each other; this only changes the flag in the state." },
    { name: "Jump growth", text: "Change the jump size from doubling to another growth; positions then grow differently, so recheck the stop test." },
    { name: "Stop bound", text: "Stop when the position can no longer return to the target; with one-step back moves that is just past the target." },
  ],
  patterns: [
    { name: "State triple", text: "The state is position, jump count and whether the last move was a step back." },
    { name: "Count at target", text: "Reaching the target adds one way, but the walk continues because it can leave and return." },
    { name: "Prune overshoot", text: "Beyond target plus one a path cannot come back, so return zero there." },
  ],
};
