// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Row and column tallies",
  templateName: "problem1267-main",
  title: "Count Servers that Communicate",
  similarProblems: [
    {
      "number": 1380,
      "title": "Lucky Numbers in a Matrix",
      "relation": "similar_to",
      "pattern": "row and column summaries"
    },
    {
      "number": 2482,
      "title": "Difference Between Ones and Zeros in Row and Column",
      "relation": "similar_to",
      "pattern": "row and column counts"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Count servers in total", text: "Sum only the servers with a tally above one." },
    { name: "Union find", text: "Group servers by shared row or column if components matter." },
  ],
  patterns: [
    { name: "Pre-count", text: "Count each row and column once, then test every cell." },
    { name: "Both tallies", text: "A server counts if either its row or its column has another one." },
  ],
};
