// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a DFS and keeps, for each value from 1 to 50, a stack of the nearest ancestors that carry it.

const SIMILAR = [
  { number: 2246, title: 'Longest Path With Different Adjacent Characters', relation: 'similar_to', pattern: 'tree DFS that passes state from parent to child' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a dictionary holds the most recent match' },
];

const CODE = `def coprime_ancestors(nums, edges):
    from math import gcd
    n = len(nums)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    # nearest ancestor per value 1..50, as a stack of (depth, node)
    stacks = [[] for _ in range(51)]
    answer = [-1] * n

    def dfs(node, parent, depth):
        best_depth, best_node = -1, -1
        for v in range(1, 51):
            if stacks[v] and gcd(v, nums[node]) == 1 and stacks[v][-1][0] > best_depth:
                best_depth, best_node = stacks[v][-1]
        answer[node] = best_node
        stacks[nums[node]].append((depth, node))
        for nxt in graph[node]:
            if nxt != parent:
                dfs(nxt, node, depth + 1)
        stacks[nums[node]].pop()

    dfs(0, -1, 0)
    return answer
`;

export const template = {
  category: 'Trees',
  pattern: 'DFS with per-value ancestor stacks',
  templateName: 'dfs-value-stack',
  title: 'Nearest coprime ancestor in a tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value range', text: 'Change the 1 to 50 range to the value bound in the statement.' },
    { name: 'Relation', text: 'Replace the coprime test with another pairwise rule.' },
    { name: 'Answer', text: 'Return depth or value instead of the node when the question asks for that.' },
  ],
  patterns: [
    { name: 'Stack per value', text: 'The most recent ancestor with a value is the top of that value stack.' },
    { name: 'Push and pop on the way', text: 'Entering a node pushes it and leaving pops it, so stacks always reflect the path.' },
    { name: 'Small value range', text: 'A bounded value range makes the check over all values cheap.' },
  ],
};
