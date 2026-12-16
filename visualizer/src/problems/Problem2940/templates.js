// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: next greater with a monotonic stack. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 496, title: "Next Greater Element I", relation: "similar_to", pattern: "next greater value with a stack" },
  { number: 503, title: "Next Greater Element II", relation: "similar_to", pattern: "monotonic stack over indices" },
];

const CODE = "def leftmost_building_queries(heights, queries):\n    answers = []\n    for a, b in queries:\n        if a > b:\n            a, b = b, a\n        if a == b or heights[a] < heights[b]:\n            answers.append(b)\n            continue\n        need = heights[a]\n        found = -1\n        for j in range(b + 1, len(heights)):\n            if heights[j] > need:\n                found = j\n                break\n        answers.append(found)\n    return answers\n";

export const template = {
  category: "Stack",
  pattern: "Next greater with a monotonic stack",
  templateName: "next-greater-monotonic",
  title: "Find Building Where Alice and Bob Can Meet",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Meet point", text: "Alice and Bob can meet at a building that is taller than both starts." },
    { name: "Query", text: "Each query asks for the leftmost valid building." },
    { name: "Same building", text: "A query with equal endpoints is answered directly." },
  ],
  patterns: [
    { name: "Process queries by height", text: "Sort queries so the stack can answer them." },
    { name: "Search the stack", text: "Binary search finds the first taller building." },
  ],
};
