// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `from bisect import bisect_left

def successful_pairs(spells, potions, success):
    ordered = sorted(potions)
    n = len(ordered)
    out = []
    for s in spells:
        need = -(-success // s)
        out.append(n - bisect_left(ordered, need))
    return out
`;

export const template = {
  category: "Searching",
  pattern: "Sort once, bisect per query",
  templateName: "sort-bisect-count",
  title: "Count partners that clear a threshold",
  similarProblems: [
    { number: 2389, title: "Longest Subsequence With Limited Sum", relation: "similar_to", pattern: "sort once, then binary search for each query" },
    { number: 475, title: "Heaters", relation: "similar_to", pattern: "binary search in a sorted array for the nearest candidate" },
    { number: 744, title: "Find Smallest Letter Greater Than Target", relation: "similar_to", pattern: "binary search for the first element past a bound" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Ceiling division", text: "The needed potion strength is the ceiling of the target divided by the spell, so compute it with integer arithmetic." },
    { name: "Counting instead of picking", text: "The count is the number of potions from the found index to the end of the sorted list." },
  ],
  patterns: [
    { name: "Sort once", text: "Sort the potions a single time and reuse them for every spell." },
    { name: "First success", text: "Search for the first potion that reaches the target, then count the rest." },
  ],
};
