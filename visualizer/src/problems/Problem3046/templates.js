// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// A value can be split between the two halves only if it appears at most twice, so one count check decides the answer.

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: "general_pattern", pattern: "count values in one scan" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash map of seen values" },
  { number: 41, title: "First Missing Positive", relation: "general_pattern", pattern: "a set of seen values" },
];

const CODE = `def can_split(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
        if count[x] > 2:
            return False
    return True
`;

export const template = {
  category: "Hash Table",
  pattern: "Count each value, check at most twice",
  templateName: "count-at-most-two",
  title: "Split the array into two distinct halves",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Halves", text: "Change the limit when the split has more than two parts." },
    { name: "Distinct", text: "Count distinct values when the halves must hold different sets." },
    { name: "Output", text: "Return the halves when asked." },
  ],
  patterns: [
    { name: "Count limit", text: "Each value can occupy at most one slot per half." },
    { name: "Early exit", text: "The first value with three copies decides the answer." },
    { name: "One pass", text: "A hash map finishes in one scan." },
  ],
};
