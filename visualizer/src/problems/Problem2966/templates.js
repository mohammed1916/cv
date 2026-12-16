// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted groups of three. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1296, title: "Divide Array in Sets of K Consecutive Numbers", relation: "similar_to", pattern: "greedy grouping of sorted values" },
  { number: 628, title: "Maximum Product of Three Numbers", relation: "similar_to", pattern: "sorted triples" },
];

const CODE = "def divide_array(nums, k):\n    values = sorted(nums)\n    groups = []\n    for i in range(0, len(values), 3):\n        group = values[i:i + 3]\n        if group[2] - group[0] > k:\n            return []\n        groups.append(group)\n    return groups\n";

export const template = {
  category: "Greedy",
  pattern: "Sorted groups of three",
  templateName: "sorted-groups-three",
  title: "Divide Array Into Arrays With Max Difference",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group size", text: "Each group holds three values." },
    { name: "Max difference", text: "Values in a group must differ by at most k." },
    { name: "Impossible", text: "A group that breaks the limit makes the answer empty." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorted order makes groups contiguous." },
    { name: "Group consecutive", text: "Take three consecutive values per group." },
  ],
};
