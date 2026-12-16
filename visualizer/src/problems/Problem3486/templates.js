// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree DFS that carries a set of seen values and the best path found so far.

const SIMILAR = [
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'a depth-first search that reports the best path through each node' },
  { number: 2246, title: 'Longest Path With Different Adjacent Characters', relation: 'similar_to', pattern: 'a tree path with a restriction on the values along it' },
];

const CODE = `def longest_special_path(children, weight, value, root=0):
    best = [0, 0]                  # (length, fewest nodes)

    def dfs(u, path_len, path_nodes, seen, twice_used):
        if (path_len, -path_nodes) > (best[0], -best[1]):
            best[0], best[1] = path_len, path_nodes
        for v in children.get(u, []):
            w = weight[(u, v)]
            if value[v] not in seen:
                seen.add(value[v])
                dfs(v, path_len + w, path_nodes + 1, seen, twice_used)
                seen.discard(value[v])
            elif not twice_used:
                dfs(v, path_len + w, path_nodes + 1, seen, True)

    dfs(root, 0, 1, {value[root]}, False)
    return best
`;

export const template = {
  category: 'Tree',
  pattern: 'Path search with a seen set',
  templateName: 'tree-path-seen-set',
  title: 'Longest tree path with a relaxed distinct rule',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeat limit', text: 'Change the twice flag to allow a different number of repeats.' },
    { name: 'Tie break', text: 'Change the comparison when another tie rule applies.' },
    { name: 'Direction', text: 'Walk up as well as down when the path may bend.' },
  ],
  patterns: [
    { name: 'Carry a seen set', text: 'The set holds the values on the current path, and it is undone on return.' },
    { name: 'Best per walk', text: 'The best path is updated at each node as the walk goes.' },
  ],
};
