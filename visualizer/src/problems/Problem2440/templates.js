// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Try each component count that divides the total, and check each one with a bottom-up pass that cuts a subtree as soon as it reaches the target.

const SIMILAR = [
  { number: 1483, title: "Kth Ancestor of a Tree Node", relation: "general_pattern", pattern: "a tree pass with state per node" },
  { number: 2003, title: "Smallest Missing Genetic Value in Each Subtree", relation: "general_pattern", pattern: "a bottom-up pass over children" },
  { number: 1377, title: "Frog Position After T Seconds", relation: "general_pattern", pattern: "a rooted tree walk" },
];

const CODE = `def max_components(values, edges):
    total = sum(values)
    adj = [[] for _ in values]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    best = 1
    for parts in range(2, len(values) + 1):
        if total % parts:
            continue
        target = total // parts
        cuts = [0]
        def dfs(u, p):
            s = values[u]
            for v in adj[u]:
                if v != p:
                    s += dfs(v, u)
            if s == target:
                cuts[0] += 1
                return 0
            return s
        if dfs(0, -1) == 0 and cuts[0] == parts:
            best = parts
    return best - 1
`;

export const template = {
  category: "Tree",
  pattern: "Try divisors of the total and cut subtrees",
  templateName: "component-cut-divisor-check",
  title: "Create components with the same value",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Target rule", text: "Change the target when components must be a different size." },
    { name: "Edge removal", text: "Count removed edges when the statement asks for them." },
    { name: "Root choice", text: "Start the walk from another node when the tree is rooted differently." },
  ],
  patterns: [
    { name: "Divisor candidates", text: "A valid split must divide the total into equal shares." },
    { name: "Cut on match", text: "A subtree with the target sum is cut off and counted." },
    { name: "Bottom-up", text: "Child sums are ready before the parent is checked." },
  ],
};
