// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def occurrences(nums, queries, x):\n    positions = [i for i, v in enumerate(nums) if v == x]\n    answer = []\n    for q in queries:\n        if q <= len(positions):\n            answer.append(positions[q - 1])\n        else:\n            answer.append(-1)\n    return answer\n";

export const template = {
  category: "Array",
  pattern: "Array + Hash Table",
  templateName: "find-occurrences-of-an-element-in-an-array",
  title: "Find Occurrences of an Element in an Array",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Record the positions of x in order, then answer each query with the position of its occurrence number." }],
};
