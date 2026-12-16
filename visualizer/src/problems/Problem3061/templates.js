// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: water level from both sides. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 42, title: "Trapping Rain Water", relation: "variation_of", pattern: "water level from the tallest sides" },
  { number: 407, title: "Trapping Rain Water II", relation: "similar_to", pattern: "water level grown from the border" },
];

const CODE = "def trapped_water(Heights):\n    rows = [dict(row) for row in sorted(Heights, key=lambda row: row[\"id\"])]\n    peak = 0\n    for row in rows:\n        peak = max(peak, row[\"height\"])\n        row[\"left_peak\"] = peak\n    peak = 0\n    for row in reversed(rows):\n        peak = max(peak, row[\"height\"])\n        row[\"right_peak\"] = peak\n    total = 0\n    for row in rows:\n        total += min(row[\"left_peak\"], row[\"right_peak\"]) - row[\"height\"]\n    return [{\"total_trapped_water\": total}]\n";

export const template = {
  category: "Two Pointers",
  pattern: "Water level from both sides",
  templateName: "water-level-two-pointers",
  title: "Calculate Trapping Rain Water",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Bar heights", text: "Each bar holds water up to the lower of its tallest neighbours." },
    { name: "Pointer side", text: "The lower side moves inward." },
    { name: "Zero", text: "A level with no walls holds no water." },
  ],
  patterns: [
    { name: "Track the max on each side", text: "Keep the highest wall seen from each end." },
    { name: "Move the lower end", text: "The lower wall decides the water at that position." },
  ],
};
