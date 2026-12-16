// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Self join on ordered pairs.
const CODE = "SELECT a.id AS p1, b.id AS p2,\n       ABS(a.x - b.x) * ABS(a.y - b.y) AS area\nFROM Points AS a\nJOIN Points AS b\n  ON a.id < b.id\nWHERE a.x <> b.x AND a.y <> b.y\nORDER BY area DESC, p1, p2\n";

export const template = {
  category: 'Database',
  pattern: 'Self join on ordered pairs',
  templateName: 'self-join-pair-area',
  title: 'Rectangles Area',
  similarProblems: [
    { number: 181, title: 'Employees Earning More Than Their Managers', relation: 'similar_to', pattern: 'self join to compare two rows of one table' },
    { number: 197, title: 'Rising Temperature', relation: 'similar_to', pattern: 'self join pairing each row with another row of the same table' },
  ],
  code: CODE,
  commonChanges: [
    { name: "Pair direction", text: "Use a.id < b.id so each unordered pair appears once." },
    { name: "Degenerate shapes", text: "Equal x or equal y gives zero area, so exclude them." },
    { name: "Ordering", text: "Sort by the computed value, then by the ids to make ties stable." },
  ],
  patterns: [
    { name: "Self join", text: "Joining a table to itself enumerates pairs." },
    { name: "Canonical order", text: "An inequality on ids removes mirrored duplicates." },
    { name: "Compute after pairing", text: "Derived values are computed on the paired row." },
  ],
};
