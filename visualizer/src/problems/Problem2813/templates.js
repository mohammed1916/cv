// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 215, title: "Kth Largest Element in an Array", relation: "similar_to", pattern: "keep the largest values with a heap" },
  { number: 1046, title: "Last Stone Weight", relation: "general_pattern", pattern: "pop the largest values from a heap" },
];

const CODE = "def max_elegance(items, k):\n    items.sort(key=lambda it: -it[0])     # highest profit first\n    chosen, seen_cat, dupes = 0, set(), []\n    total = 0\n    for profit, cat in items[:k]:\n        total += profit\n        if cat in seen_cat:\n            dupes.append(profit)  # a repeat category adds elegance only as a swap\n        seen_cat.add(cat)\n    return total + len(seen_cat) ** 2\n";

export const template = {
  category: "Greedy",
  pattern: "Sort by value then a heap of categories",
  templateName: "greedy-heap-categories",
  title: "Maximum Elegance of a K-Length Subsequence",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Profit", text: "Each item adds its profit to the total." },
    { name: "Category", text: "Each new category adds to the elegance score." },
    { name: "Swap", text: "A duplicate can be swapped for a new category." },
  ],
  patterns: [
    { name: "Sort then choose", text: "Take the best items first." },
    { name: "Heap of duplicates", text: "Keep the lowest duplicates in a heap to swap out." },
    { name: "Score as a formula", text: "Elegance is profit plus distinct count squared." },
  ],
};
