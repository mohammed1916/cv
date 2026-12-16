// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: minimum days to exact score. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: "similar_to", pattern: "minimum count to reach a total" },
  { number: 279, title: "Perfect Squares", relation: "similar_to", pattern: "minimum parts summing to n" },
];

const CODE = "def min_days(n):\ninf\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Minimum days to exact score",
  templateName: "minimum-days-exact-score",
  title: "Minimum Days to Score Exactly N Points",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Score", text: "Each day adds points." },
    { name: "Exact", text: "The total must equal the target." },
    { name: "Minimum", text: "The answer is the fewest days." },
  ],
  patterns: [
    { name: "DP by score", text: "Track minimum days for each score." },
    { name: "Add per day", text: "Each day extends the reachable scores." },
  ],
};
