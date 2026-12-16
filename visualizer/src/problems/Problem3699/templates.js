// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting DP over the last value and the direction of the last step.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'count paths built one step at a time' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'count ways where each state depends on earlier states' },
];

const CODE = `def count_zigzag(length, low, high, MOD=10**9 + 7):
    values = range(low, high + 1)
    # up[v]: arrays ending at v whose last step went up; down[v]: last step went down
    up = {v: 1 for v in values}
    down = {v: 1 for v in values}
    for _ in range(length - 1):
        new_up = {v: sum(down[u] for u in values if u < v) % MOD for v in values}
        new_down = {v: sum(up[u] for u in values if u > v) % MOD for v in values}
        up, down = new_up, new_down
    return (sum(up.values()) + sum(down.values())) % MOD
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Counting DP with a direction flag',
  templateName: 'zigzag-direction-dp',
  title: 'Number of zigzag arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Change the value range when the allowed values differ.' },
    { name: 'Faster', text: 'Use prefix sums over values to replace the inner sums.' },
  ],
  patterns: [
    { name: 'Last value and flag', text: 'The next step depends only on the last value and whether it went up or down.' },
    { name: 'Alternate', text: 'Each step must flip the direction, so the two tables swap roles.' },
  ],
};
