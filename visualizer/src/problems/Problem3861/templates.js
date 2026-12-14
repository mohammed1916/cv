// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimum_capacity_box(capacity, item_size):\n    best = -1\n    for i, cap in enumerate(capacity):\n        if cap < item_size:\n            continue\n        if best == -1 or cap < capacity[best]:\n            best = i\n    return best";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "minimum-capacity-box",
  title: "Minimum Capacity Box",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Find the index of the smallest box that still fits the item, taking the lowest index on a tie, or return -1 if no box is large enough." }],
};
