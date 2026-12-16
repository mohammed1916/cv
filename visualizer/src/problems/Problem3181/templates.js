// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "reachable subset sums stored as bits" },
  { number: 3180, title: "Maximum Total Reward Using Operations I", relation: "similar_to", pattern: "same rule with small values" },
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
    { name: "Bound", text: "Mask off the bits at or above the reward before shifting, as the rule demands." },
    { name: "Mask size", text: "Keep the mask no longer than twice the largest reward." },
    { name: "Small values", text: "With small values a plain set of totals is enough." },
  ],
  patterns: [
    { name: "Bitset as set", text: "One bit per total makes the reachable set quick to update." },
    { name: "Shift by reward", text: "Taking a reward shifts the allowed bits up by that value." },
    { name: "Answer from top bit", text: "The highest set bit is the best total." },
  ],
};
