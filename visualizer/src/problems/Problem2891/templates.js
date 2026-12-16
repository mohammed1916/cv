// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: method chaining with a sequence. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "similar_to", pattern: "a chain of array steps" },
  { number: 2635, title: "Apply Transform Over Each Element in Array", relation: "similar_to", pattern: "a callback applied to each item" },
];

const CODE = "import pandas as pd\n\ndef find_heavy_animals(animals: pd.DataFrame) -> pd.DataFrame:\n    return (\n        animals[animals[\"weight\"] > 100]\n        .sort_values(\"weight\", ascending=False)\n        [[\"name\"]]\n    )\n";

export const template = {
  category: "Functions",
  pattern: "Method chaining with a sequence",
  templateName: "method-chaining-sequence",
  title: "Method Chaining",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Chain", text: "Each method returns the object that the next call uses." },
    { name: "Order", text: "Calls run in the order written." },
    { name: "Empty", text: "An empty input passes through unchanged." },
  ],
  patterns: [
    { name: "Return self", text: "Each method returns the same object." },
    { name: "Apply in order", text: "Each step transforms the result of the last." },
  ],
};
