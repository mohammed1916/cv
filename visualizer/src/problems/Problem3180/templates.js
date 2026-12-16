// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "reachable subset sums with a bound" },
  { number: 3181, title: "Maximum Total Reward Using Operations II", relation: "similar_to", pattern: "same rule with larger values" },
];

const CODE = `def max_total_reward(rewards):
    values = sorted(set(rewards))
    reachable = {0}                      # totals that can be reached so far
    for v in values:
        new = {t + v for t in reachable if t < v}   # only add v when the total is below v
        reachable |= new
    return max(reachable)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Sorted subset sums with a bound',
  templateName: 'sorted-bounded-subset',
  title: 'Maximum total reward using operations I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Bound", text: "A reward is taken only when the current total is below it; change this test to the stated rule." },
    { name: "Duplicates", text: "Duplicate rewards are useless, so use the set of distinct values." },
    { name: "Bitset form", text: "Use a bitmask of reachable totals when the values become large." },
  ],
  patterns: [
    { name: "Sorted items", text: "Sorted rewards mean each is checked against a single bound." },
    { name: "Reachable set", text: "Keep every total reachable with the rewards used so far." },
    { name: "Best total", text: "The answer is the largest reachable total." },
  ],
};
