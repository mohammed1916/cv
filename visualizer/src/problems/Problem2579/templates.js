// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def count_colored_cells(minutes):\n    count = 1\n    for minute in range(2, minutes + 1):\n        count += 4 * (minute - 1)\n    return count\n";

const SIMILAR = [
  { number: 1739, title: 'Building Boxes', relation: 'general_pattern', pattern: 'growth by triangular layers' },
  { number: 441, title: 'Arranging Coins', relation: 'general_pattern', pattern: 'sum of 1..k style counting' },
];

export const template = {
  category: "Math",
  pattern: "Math + Bit Manipulation",
  templateName: "count-total-number-of-colored-cells",
  title: "Count Total Number of Colored Cells",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Different growth', text: 'A faster growth rule changes the number added per minute.' },
    { name: 'Closed form', text: 'Sum the ring sizes to get 2n squared minus 2n plus 1.' },
  ],
  patterns: [
    { name: 'Rings by minute', text: 'Each minute adds a ring of 4 times the previous minute cells.' },
    { name: 'Accumulate', text: 'Add the ring to the running total and return after n minutes.' },
  ],
};
