// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: smallest pairs matched. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "match small needs with small supplies" },
  { number: 1679, title: "Max Number of K-Sum Pairs", relation: "similar_to", pattern: "two pointers over a sorted list" },
];

const CODE = "def max_marked_indices(nums):\n    values = sorted(nums)\n    half = len(values) // 2\n    count = 0\n    for j in range(half, len(values)):\n        if count < half and 2 * values[count] <= values[j]:\n            count += 1\n    return 2 * count\n";

export const template = {
  category: "Greedy",
  pattern: "Smallest pairs matched",
  templateName: "smallest-pairs-matched",
  title: "Find the Maximum Number of Marked Indices",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Marked index", text: "A pair of indices is marked when the smaller value is at most half of the larger." },
    { name: "Pair count", text: "Each index can be used in at most one pair." },
    { name: "Odd length", text: "One index may be left unmarked." },
  ],
  patterns: [
    { name: "Sort then pair", text: "Pair the smallest values with the largest possible partners." },
    { name: "Binary search on count", text: "Test whether a number of pairs is possible." },
  ],
};
