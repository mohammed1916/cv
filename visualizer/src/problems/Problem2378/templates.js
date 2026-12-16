// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Post-order tree DP: each node is either free or matched to one child, and empty selections are allowed.

const SIMILAR = [
  { number: 337, title: "House Robber III", relation: "similar_to", pattern: "a tree DP with taken and not-taken states" },
  { number: 968, title: "Binary Tree Cameras", relation: "similar_to", pattern: "a post-order state per node" },
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "general_pattern", pattern: "combine child results at each node" },
];

const CODE = `def best_edges(children, value):
    def dfs(u):
        free = 0
        best_gain = 0
        for v in children[u]:
            cf, cm = dfs(v)
            free += max(cf, cm)
            best_gain = max(best_gain, value[v] + cf - max(cf, cm))
        matched = free + best_gain
        return free, matched
    f, m = dfs(0)
    return max(f, m)
`;

export const template = {
  category: "Tree",
  pattern: "Post-order DP with two states per node",
  templateName: "tree-dp-matched-or-free",
  title: "Choose edges to maximise the score in a tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Matching limit", text: "Change the state count when a node may take several edges." },
    { name: "Score", text: "Replace the gain formula when the score uses another rule." },
    { name: "Root", text: "Pick a different root when the statement names one." },
  ],
  patterns: [
    { name: "Children first", text: "A node's answer depends only on its children, so the walk goes bottom-up." },
    { name: "Two states", text: "Each node keeps its best total with and without a matched child." },
    { name: "Empty allowed", text: "Choosing nothing is always a valid base case." },
  ],
};
