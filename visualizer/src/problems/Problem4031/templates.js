// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def missing_ranges(nums, lower, upper):\n    present = set(nums)\n    ranges = []\n    start = None\n    last = None\n    for v in range(lower, upper + 1):\n        if v not in present:\n            if start is None:\n                start = v\n            last = v\n        elif start is not None:\n            ranges.append([start, last])\n            start = None\n    if start is not None:\n        ranges.append([start, last])\n    return ranges\n";

export const template = {
  category: "Array",
  pattern: "Array + Math",
  templateName: "find-all-numbers-disappeared-in-an-array-ii",
  title: "Find All Numbers Disappeared in an Array II",
  similarProblems: [
    { number: 448, title: "Find All Numbers Disappeared in an Array", relation: "variation_of", pattern: "find which numbers in a range are absent" },
    { number: 228, title: "Summary Ranges", relation: "similar_to", pattern: "merge consecutive numbers into ranges" },
    { number: 163, title: "Missing Ranges", relation: "variation_of", pattern: "report gaps inside a lower to upper bound as ranges" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Large bounds", text: "If upper minus lower is huge, sort the values and walk the gaps instead of stepping through each number." },
    { name: "Output format", text: "Here a range is [start, end]; a single missing number could be reported as a one-item range instead." },
    { name: "Duplicates", text: "A set makes repeated values harmless." },
  ],
  patterns: [
    { name: "Open and close a range", text: "Start a range at the first missing value and close it when a present value appears." },
    { name: "Final range", text: "After the loop, close any range still open at the upper bound." },
    { name: "Nothing missing", text: "If every value is present, return an empty list." },
  ],
};
