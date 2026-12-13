// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the one-pass greedy method: track a running balance, and when it drops below zero, restart the candidate after the current position.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'a running sum that restarts when it turns negative, the same reset idea applied to a best-subarray total' },
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'track the farthest reachable position in one pass and give up only when the walk is cut off' },
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'a single left-to-right sweep that extends the current reach and commits to the next segment when it ends' },
];

const CODE = `def can_complete_circuit(gas, cost):
    total = 0
    tank = 0
    start = 0
    for i in range(len(gas)):
        gain = gas[i] - cost[i]
        total += gain
        tank += gain
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1
`;

export const template = {
  category: 'Greedy',
  pattern: 'Reset the candidate start when the running balance drops below zero',
  templateName: 'greedy-reset-candidate',
  title: 'Gas station',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Feasibility check', text: 'Keep the overall total separately; it alone decides whether any valid start exists, while the running tank only chooses the candidate.' },
    { name: 'Return value', text: 'Return the start index, a boolean, or the number of valid starts; the single pass stays the same and only the final answer changes.' },
    { name: 'Circular indexing', text: 'When the track wraps around, the scan runs over one lap; the candidate index may reach the array length and is then reduced to a valid position.' },
  ],
  patterns: [
    { name: 'Running balance', text: 'Keep a running sum of gains minus costs; a negative balance proves that no start inside the current segment can reach the next position.' },
    { name: 'Restart after the failure', text: 'When the balance fails at position i, every start from the old candidate through i fails too, so the next candidate is i + 1.' },
    { name: 'Global total decides', text: 'Whether the total over the whole cycle is non-negative is a separate test; it is what makes a single surviving candidate a real answer.' },
  ],
};
