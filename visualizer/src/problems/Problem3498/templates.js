// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: weighted letter degree. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of values" },
  { number: 1592, title: "Rearrange Spaces Between Words", relation: "similar_to", pattern: "letters mapped to values" },
];

const CODE = "def reverse_degree(s):\n    total = 0\n    for i, ch in enumerate(s, start=1):\n        rank = 26 - (ord(ch) - ord('a'))\n        total += rank * i\n    return total\n";

export const template = {
  category: "String",
  pattern: "Weighted letter degree",
  templateName: "weighted-letter-degree",
  title: "Reverse Degree of a String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Degree", text: "Each letter has a value from its position." },
    { name: "Sum", text: "The answer is the total of degrees." },
    { name: "Reverse", text: "The string is reversed for the calculation." },
  ],
  patterns: [
    { name: "Map letters", text: "Map each letter to a number." },
    { name: "Sum values", text: "Add the values for the string." },
  ],
};
