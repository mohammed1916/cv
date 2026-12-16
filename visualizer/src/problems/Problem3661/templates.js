// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the items, clips each one by its neighbours, and runs a two-state DP over left and right choices.

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'two-state DP over taking or skipping each item' },
  { number: 1388, title: 'Pizza With 3n Slices', relation: 'similar_to', pattern: 'choose items on a circle with a no-adjacent rule' },
];

const CODE = `def max_bullets(positions, reach):
    robots = sorted(positions)
    m = len(robots)
    # left[i]: best total when the robot at i fires left, right[i]: fires right
    left = [0] * m
    right = [0] * m
    for i in range(m):
        lo = robots[i - 1] + reach if i else -float("inf")
        left[i] = min(reach, robots[i] - lo)  # clipped at the left neighbour
    for i in range(m - 1, -1, -1):
        hi = robots[i + 1] - reach if i + 1 < m else float("inf")
        right[i] = min(reach, hi - robots[i])
    dp = [0, 0]
    for i in range(m):
        dp = [max(dp), max(dp[0] + left[i], dp[1] + right[i])]
    return max(dp)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Clip by neighbours, then two-state DP',
  templateName: 'neighbour-clip-two-state',
  title: 'Bullets fired by robots',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reach', text: 'Change the clip rule when reach depends on the robot.' },
    { name: 'States', text: 'Add a third state when a robot may choose not to fire.' },
  ],
  patterns: [
    { name: 'Neighbour limits', text: 'Each choice is capped by the nearest other robot, so the options can be computed first.' },
    { name: 'Two states', text: 'The DP only needs the best value for the last robot firing each way.' },
  ],
};
