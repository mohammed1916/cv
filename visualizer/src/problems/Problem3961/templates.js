// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def max_ratings(units):\n    if len(units[0]) == 1:\n        return sum(device[0] for device in units)\n    rows = [sorted(device) for device in units]\n    lowest = min(row[0] for row in rows)\n    sink = min(range(len(rows)), key=lambda i: rows[i][1])\n    total = lowest\n    for i, row in enumerate(rows):\n        if i != sink:\n            total += row[1]\n    return total\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "maximize-sum-of-device-ratings",
  title: "Maximize Sum of Device Ratings",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each device holds the same number of units and is rated by its smallest capacity, or 0 when empty. Each device may hand one unit to another device at most once; return the largest possible sum of ratings." }],
};
