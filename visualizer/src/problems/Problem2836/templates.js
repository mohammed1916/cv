// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1483, title: "Kth Ancestor of a Tree Node", relation: "similar_to", pattern: "jump by powers of two" },
  { number: 834, title: "Sum of Distances in Tree", relation: "general_pattern", pattern: "accumulate values along paths" },
];

const CODE = "def max_value(receiver, k):\n    LOG = 35\n    nxt = [receiver]\n    total = [receiver]\n    for _ in range(LOG):\n        nxt.append([nxt[-1][v] for v in range(n)])   # jump 2^i ahead\n        total.append(...)                         # sum over those jumps\n    return best_start_value(nxt, total, k)\n";

export const template = {
  category: "Binary Lifting",
  pattern: "Jump doubling for a path sum",
  templateName: "binary-lifting-path-sum",
  title: "Maximize Value of Function in a Ball Passing Game",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Jump", text: "Each pass sends the ball to the next receiver." },
    { name: "Doubling", text: "Jumps of size one, two, four and so on reach any step." },
    { name: "Sum", text: "Each jump remembers the sum of the ids passed." },
  ],
  patterns: [
    { name: "Power of two jumps", text: "Doubling reaches k steps in log k moves." },
    { name: "Precomputed table", text: "Jump tables are built once." },
    { name: "Value sum", text: "Each start stores both the end and the total." },
  ],
};
