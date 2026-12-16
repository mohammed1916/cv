// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def number_of_unplaced_fruits(fruits, baskets):\n    caps = list(baskets)\n    unplaced = 0\n    for f in fruits:\n        for i in range(len(caps)):\n            if caps[i] >= f:\n                caps[i] = 0\n                break\n        else:\n            unplaced += 1\n    return unplaced\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "fruits-into-baskets-iii",
  title: "Fruits Into Baskets III",
  similarProblems: [
    { number: 3477, title: 'Fruits Into Baskets II', relation: 'similar_to', pattern: 'same fit on a small input' },
    { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'segment tree with point updates' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Small input', text: 'For short lists, a linear scan over baskets works.' },
    { name: 'Capacity update', text: 'Set a used basket to -1 so the tree skips it.' },
    { name: 'Smallest fit', text: 'For the tightest basket, use a sorted container rather than a max tree.' },
  ],
  patterns: [{ name: 'Core idea', text: "Each fruit takes the leftmost basket that can hold it; a max segment tree over capacities finds that basket by descent." }],
};
