// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimum_floor_boxes(n):\n    m = 0\n    while (m + 1) * (m + 2) * (m + 3) // 6 <= n:\n        m += 1\n    remaining = n - m * (m + 1) * (m + 2) // 6\n    floor = m * (m + 1) // 2\n    extra = 0\n    while remaining > 0:\n        extra += 1\n        remaining -= extra\n    return floor + extra\n";

export const template = {
  category: "Math",
  pattern: "Math + Binary Search",
  templateName: "building-boxes",
  title: "Building Boxes",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Stack n unit boxes in a corner of a room so each box touches the floor or another box, and count the fewest boxes that must sit on the floor." }],
};
