// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a row-by-row DP where the state is the pair of colors used by the last step.

const SIMILAR = [
  { number: 256, title: 'Paint House', relation: 'similar_to', pattern: 'each house takes a color that differs from the previous house' },
  { number: 265, title: 'Paint House II', relation: 'variation_of', pattern: 'keep the best and second best color from the previous row' },
];

const CODE = `def min_cost_paint_pairs(pairs, colors=3):
    # pairs: list of (cost_left, cost_right) per step; each side must differ from the previous step
    INF = float("inf")
    dp = {}
    for a in range(colors):
        for b in range(colors):
            if a != b:
                dp[(a, b)] = pairs[0][0][a] + pairs[0][1][b]
    for step in pairs[1:]:
        nxt = {}
        for (pa, pb), cost in dp.items():
            for a in range(colors):
                for b in range(colors):
                    if a != b and a != pa and b != pb:
                        val = cost + step[0][a] + step[1][b]
                        nxt[(a, b)] = min(nxt.get((a, b), INF), val)
        dp = nxt
    return min(dp.values())
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Row DP over the last color pair',
  templateName: 'pair-color-dp',
  title: 'Cheapest coloring of paired steps',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Color count', text: 'Change the colors value; the state grows with the square of the count.' },
    { name: 'Step shape', text: 'Change the step tuple when each step covers a different set of cells.' },
    { name: 'Adjacency rule', text: 'Change the inequality tests to match which neighbors must differ.' },
  ],
  patterns: [
    { name: 'Last-step state', text: 'The DP state holds only what the next step needs to check.' },
    { name: 'Best per state', text: 'Keep the minimum cost for each state and drop the rest.' },
  ],
};
