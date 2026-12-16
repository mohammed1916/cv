// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sort with a key callback. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "similar_to", pattern: "callbacks applied to array items" },
  { number: 2634, title: "Filter Elements from Array", relation: "similar_to", pattern: "a callback decides the order of items" },
];

const CODE = "def sort_by(items, key):\n    for i in range(1, len(items)):\n        current = items[i]\n        j = i\n        while j > 0 and items[j - 1][key] > current[key]:\n            items[j] = items[j - 1]\n            j -= 1\n        items[j] = current\n    return items\n";

export const template = {
  category: "Functions",
  pattern: "Sort with a key callback",
  templateName: "sort-key-callback",
  title: "Sort By",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Key", text: "The callback gives the number used for ordering." },
    { name: "Stability", text: "Equal keys keep their order." },
    { name: "Empty array", text: "An empty array stays empty." },
  ],
  patterns: [
    { name: "Compare keys", text: "The sort compares callback results." },
    { name: "Return a new array", text: "The original array is not changed." },
  ],
};
