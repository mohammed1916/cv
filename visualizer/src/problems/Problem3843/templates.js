// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: first value with unique count. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1207, title: "Unique Number of Occurrences", relation: "similar_to", pattern: "frequency counts" },
  { number: 387, title: "First Unique Character in a String", relation: "similar_to", pattern: "first unique by counting" },
];

const CODE = "def first_unique_frequency(nums):\n    count = {}\n    for v in nums:\n        count[v] = count.get(v, 0) + 1\n    by_count = {}\n    for c in count.values():\n        by_count[c] = by_count.get(c, 0) + 1\n    for v in nums:\n        if by_count[count[v]] == 1:\n            return v\n    return -1\n";

export const template = {
  category: "Hash Table",
  pattern: "First value with unique count",
  templateName: "first-unique-frequency",
  title: "First Element with Unique Frequency",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Frequency", text: "Count how often each value appears." },
    { name: "Unique", text: "A value's frequency must appear once." },
    { name: "First", text: "Return the first element that qualifies." },
  ],
  patterns: [
    { name: "Count then scan", text: "Count frequencies, then scan in order." },
    { name: "Count frequencies of counts", text: "Check which frequencies repeat." },
  ],
};
