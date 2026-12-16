// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bitset reachable sums: a bitmask holds every reachable total, shifted when a reward is taken.

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'reachable subset sums stored as a bitmask' },
];

const CODE = `def max_total_reward(rewards):
    values = sorted(set(rewards))
    reach = 1                            # bit t set means total t is reachable
    for v in values:
        # a reward v can be taken from any total below v, giving a total below 2v
        taken = (reach & ((1 << v) - 1)) << v
        reach |= taken
    return reach.bit_length() - 1
`;

export const template = {
  category: 'Bitset DP',
  pattern: 'Reachable totals as a bitmask',
  templateName: 'bitset-reachable-totals',
  title: 'Maximum total reward using operations II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bound', text: 'Change the bound that limits the shift when the rule changes.' },
    { name: 'Range', text: 'Keep the mask size tied to the largest possible total.' },
  ],
  patterns: [
    { name: 'Bitset as set', text: 'A bit per total makes the reachable set fast to update.' },
    { name: 'Shift by reward', text: 'Taking a reward is a shift of the reachable bits.' },
  ],
};
