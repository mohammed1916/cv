// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_colored_cells(minutes):\n    count = 1\n    for minute in range(2, minutes + 1):\n        count += 4 * (minute - 1)\n    return count\n";

export const template = {
  category: "Math",
  pattern: "Math + Bit Manipulation",
  templateName: "count-total-number-of-colored-cells",
  title: "Count Total Number of Colored Cells",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each minute adds a ring of four times the minute index minus one cells around the first colored cell." }],
};
