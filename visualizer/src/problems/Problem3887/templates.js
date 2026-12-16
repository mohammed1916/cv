import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Union Find",
  pattern: "Parity union-find",
  templateName: "incremental-even-weighted-cycle-queries",
  title: "Incremental Even-Weighted Cycle Queries",
  similarProblems: [
    { number: 785, title: "Is Graph Bipartite?", relation: "similar_to", pattern: "two colours with parity constraints" },
    { number: 990, title: "Satisfiability of Equality Equations", relation: "similar_to", pattern: "union-find with consistency checks" },
    { number: 684, title: "Redundant Connection", relation: "similar_to", pattern: "detect an edge that closes a cycle" },
  ],
  code: python,
  commonChanges: [
    { name: "Odd cycles", text: "Require odd total weight on cycles by changing the equality test." },
    { name: "Rollback", text: "If edges may be removed, use union-find with rollback." },
    { name: "Count rejected", text: "Count the edges rejected instead of those kept." },
  ],
  patterns: [
    { name: "Weight to the root", text: "Store the XOR of weights from each node to its root." },
    { name: "Cycle test", text: "An edge inside one component closes a cycle with weight pu ^ pv ^ w; keep it only if that is 0." },
  ],
};
