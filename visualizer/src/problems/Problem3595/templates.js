// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 136, title: "Single Number", relation: "general_pattern", pattern: "xor cancels repeated values" },
  { number: 260, title: "Single Number III", relation: "similar_to", pattern: "split values by a bit" },
];

const CODE = "def once_twice(nums):\n    count = Counter(nums)\n    once = [v for v in count if count[v] == 1]\n    return once\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Values that appear once or twice",
  templateName: "xor-once-twice",
  title: "Once Twice",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Count", text: "Each value is counted." },
    { name: "Once", text: "Values with count one are kept." },
    { name: "Output", text: "The list is returned." },
  ],
  patterns: [
    { name: "Count map", text: "Store how often each value appears." },
    { name: "Filter by count", text: "Select by count." },
    { name: "Single pass", text: "Count once, then read." },
  ],
};
