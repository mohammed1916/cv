// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The best route alternates between stones, so the largest gap between stones two apart is the answer.

const SIMILAR = [
  { number: 1340, title: "Jump Game V", relation: "general_pattern", pattern: "a jump rule on positions" },
  { number: 45, title: "Jump Game II", relation: "general_pattern", pattern: "greedy jumps" },
  { number: 55, title: "Jump Game", relation: "general_pattern", pattern: "reachability with a bound" },
];

const CODE = `def max_jump(stones):
    best = stones[1] - stones[0]
    for i in range(2, len(stones)):
        best = max(best, stones[i] - stones[i - 2])
    return best
`;

export const template = {
  category: "Greedy",
  pattern: "Alternate picks to minimise the largest jump",
  templateName: "alternate-gap-max",
  title: "Frog jump II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Start rule", text: "Change the first gap when the frog must start from another stone." },
    { name: "Two-step rule", text: "Change the step width when the frog may jump further." },
    { name: "Route output", text: "Return the route when the statement asks for it." },
  ],
  patterns: [
    { name: "Skip one", text: "Taking every other stone keeps each jump as small as possible." },
    { name: "Widest pair", text: "The largest gap two apart is the worst jump." },
    { name: "Scan once", text: "A single pass finds the maximum gap." },
  ],
};
