// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `def distinct_strings(s, k):
    MOD = 1000000007
    windows = len(s) - k + 1          # each flip window can be applied or not
    result = 1
    for _ in range(windows):
        result = result * 2 % MOD
    return result
`;

export const template = {
  category: 'Combinatorics',
  pattern: 'Independent choices as powers of two',
  templateName: 'independent-window-power',
  title: 'Distinct strings reachable by fixed-length flips',
  similarProblems: [
    { number: 995, title: "Minimum Number of K Consecutive Bit Flips", relation: "similar_to", pattern: "flips of a window" },
    { number: 672, title: "Bulb Switcher II", relation: "similar_to", pattern: "count reachable states" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Distinct windows", text: "Each flip window is independent, so every subset is a distinct string." },
    { name: "Mod", text: "Use modular power." },
  ],
  patterns: [
    { name: "Window starts", text: "There are n minus k plus 1 window starts." },
    { name: "Two choices each", text: "Each window is applied or not, giving a power of two." },
  ],
};
