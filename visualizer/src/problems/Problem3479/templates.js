// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def number_of_unplaced_fruits(fruits, baskets):\n    caps = list(baskets)\n    unplaced = 0\n    for f in fruits:\n        for i in range(len(caps)):\n            if caps[i] >= f:\n                caps[i] = 0\n                break\n        else:\n            unplaced += 1\n    return unplaced\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "fruits-into-baskets-iii",
  title: "Fruits Into Baskets III",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each fruit takes the leftmost basket that can hold it; a max segment tree over capacities finds that basket by descent." }],
};
