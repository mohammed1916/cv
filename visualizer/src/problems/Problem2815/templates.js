// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pair each number with an earlier number that has the same largest digit, keeping the largest earlier value for each digit.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "look up a partner in a hash map" },
  { number: 1679, title: "Max Number of K-Sum Pairs", relation: "general_pattern", pattern: "pair values using a count" },
  { number: 1948, title: "Delete Duplicate Folders in System", relation: "general_pattern", pattern: "group items by a key" },
];

const CODE = `def max_pair_sum(nums):
    best = {}
    answer = -1
    for x in nums:
        d = max(int(c) for c in str(x))
        if d in best:
            answer = max(answer, best[d] + x)
        best[d] = max(best.get(d, 0), x)
    return answer
`;

export const template = {
  category: "Hash Table",
  pattern: "Largest earlier value per key",
  templateName: "largest-earlier-per-key",
  title: "Max pair sum in an array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Key", text: "Use a different key than the largest digit." },
    { name: "Pairs", text: "Use the smallest value when the rule asks for it." },
    { name: "Ties", text: "Keep the first pair when ties need a fixed rule." },
  ],
  patterns: [
    { name: "Key by digit", text: "Numbers that share a key are compared inside that group." },
    { name: "Keep the max", text: "Only the largest earlier value per key can give the best pair." },
    { name: "Single pass", text: "Each number is checked against the stored best." },
  ],
};
