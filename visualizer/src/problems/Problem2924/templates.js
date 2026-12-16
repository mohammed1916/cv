// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The champion is the only team with no incoming edge; if more than one team has none, there is no single champion.

const SIMILAR = [
  { number: 997, title: "Find the Town Judge", relation: "variation_of", pattern: "a node with in-degree rules" },
  { number: 207, title: "Course Schedule", relation: "similar_to", pattern: "directed edges and in-degree" },
  { number: 802, title: "Find Eventual Safe States", relation: "general_pattern", pattern: "directed graph state" },
];

const CODE = `def find_champion(n, edges):
    indeg = [0] * n
    for a, b in edges:
        indeg[b] += 1
    zero = [i for i in range(n) if indeg[i] == 0]
    return zero[0] if len(zero) == 1 else -1
`;

export const template = {
  category: "Graph",
  pattern: "Find the single node with no incoming edges",
  templateName: "unique-indegree-champion",
  title: "Find the champion of a tournament",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Direction", text: "Count out-degree instead when the edge direction is reversed." },
    { name: "Ties", text: "Return the smallest index when many may qualify." },
    { name: "Zero case", text: "Return -1 when no team qualifies." },
  ],
  patterns: [
    { name: "In-degree count", text: "A node with no incoming edge can be the champion." },
    { name: "Unique test", text: "Only one such node makes a clear answer." },
    { name: "Single pass", text: "Counting edges once is enough." },
  ],
};
