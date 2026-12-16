// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 34, title: "Find First and Last Position of Element in Sorted Array", relation: "similar_to", pattern: "positions of one value in an array" },
  { number: 2200, title: "Find All K-Distant Indices in an Array", relation: "similar_to", pattern: "collect indices of a matching value" },
];

const CODE = "def occurrences(nums, queries, x):\n    positions = [i for i, v in enumerate(nums) if v == x]\n    answer = []\n    for q in queries:\n        if q <= len(positions):\n            answer.append(positions[q - 1])\n        else:\n            answer.append(-1)\n    return answer\n";

export const template = {
  category: "Array",
  pattern: "Array + Hash Table",
  templateName: "find-occurrences-of-an-element-in-an-array",
  title: "Find Occurrences of an Element in an Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Many values", text: "Keep a dictionary from value to its position list when queries ask about different values." },
    { name: "Indexing", text: "Use zero-based or one-based occurrence numbers to match the statement." },
    { name: "Sorted data", text: "On a sorted array, binary search for the first position instead of building a list." },
  ],
  patterns: [
    { name: "Position list", text: "One scan stores every index of x in order." },
    { name: "Query lookup", text: "The q-th occurrence is position q minus one in that list, or minus one if there are fewer." },
    { name: "Out of range", text: "A query larger than the number of matches returns the not-found marker." },
  ],
};
