// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted reward DP: sort the rewards and keep the best total that stays below each reward.

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'subset sums with a bound on the running total' },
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
    { name: 'Bound', text: 'Change the bound test when the constraint is different.' },
    { name: 'Repeats', text: 'Allow reuse of a value by processing it in a different order when the rule permits.' },
  ],
  patterns: [
    { name: 'Sorted items', text: 'Sorting lets each item be checked against a single bound.' },
    { name: 'Reachable set', text: 'Keep every total that the chosen items can reach.' },
  ],
};
