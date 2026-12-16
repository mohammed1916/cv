// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def maximum_subtree_size(adj, colors):
    best = 0
    def dfs(u, parent):
        nonlocal best
        size = 1
        same = True
        for v in adj[u]:
            if v == parent:
                continue
            child_size, child_same = dfs(v, u)
            size += child_size
            if not child_same or colors[v] != colors[u]:
                same = False
        if same:
            best = max(best, size)
        return size, same
    dfs(0, -1)
    return best
`;

export const template = {
  category: 'Trees',
  pattern: 'Subtree summary by DFS',
  templateName: 'subtree-summary-dfs',
  title: 'Maximum subtree of the same color',
  similarProblems: [
    { number: 250, title: "Count Univalue Subtrees", relation: "similar_to", pattern: "subtree where every node matches" },
    { number: 687, title: "Longest Univalue Path", relation: "similar_to", pattern: "same-value runs in a tree" },
    { number: 572, title: "Subtree of Another Tree", relation: "similar_to", pattern: "compare whole subtrees" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Summary", text: "Return the value the question measures, such as depth or count." },
    { name: "Condition", text: "Change the same-colour check to the rule in the statement." },
  ],
  patterns: [
    { name: "Post-order summary", text: "A subtree result is ready once all of its children have reported." },
    { name: "Propagate flag", text: "One failing child makes the parent fail the rule." },
    { name: "Post-order", text: "Process children first, then decide for the node." },
  ],
};
