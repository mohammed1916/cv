// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: "general_pattern", pattern: "find a cycle in a directed graph" },
  { number: 142, title: "Linked List Cycle II", relation: "general_pattern", pattern: "walk pointers until a cycle repeats" },
];

const CODE = "def circular_chains(next_of):\n    seen = {}\n    out = []\n    for start in range(len(next_of)):\n        walk = []\n        v = start\n        while v not in seen:\n            seen[v] = start\n            walk.append(v)\n            v = next_of[v]\n        if seen[v] == start:\n            out.append(walk[walk.index(v):])\n    return out\n";

export const template = {
  category: "Graph",
  pattern: "Cycle detection in a functional graph",
  templateName: "functional-graph-cycle",
  title: "Find Circular Gift Exchange Chains",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Next pointer", text: "Each person points to one next person." },
    { name: "Cycle", text: "A walk that repeats marks a cycle." },
    { name: "Chain", text: "The cycle is the chain." },
  ],
  patterns: [
    { name: "Walk and mark", text: "Mark nodes on each walk." },
    { name: "Repeat stops", text: "A repeat ends the walk." },
    { name: "Linear time", text: "Each node is visited once." },
  ],
};
