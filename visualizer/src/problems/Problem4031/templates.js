// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def missing_ranges(nums, lower, upper):\n    present = set(nums)\n    ranges = []\n    start = None\n    last = None\n    for v in range(lower, upper + 1):\n        if v not in present:\n            if start is None:\n                start = v\n            last = v\n        elif start is not None:\n            ranges.append([start, last])\n            start = None\n    if start is not None:\n        ranges.append([start, last])\n    return ranges\n";

export const template = {
  category: "Array",
  pattern: "Array + Math",
  templateName: "find-all-numbers-disappeared-in-an-array-ii",
  title: "Find All Numbers Disappeared in an Array II",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Sort the values that are present, then walk the gaps inside [lower, upper] and merge consecutive missing numbers into ranges." }],
};
