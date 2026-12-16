// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `ans = [0] * n
state = [0] * n                         # 0 new, 1 on the current walk, 2 done
for start in range(n):
    if state[start]: continue
    path, i = [], start
    while state[i] == 0:
        state[i] = 1; path.append(i); i = nxt[i]
    if state[i] == 1:                   # the walk closed a new cycle at i
        cycle = path[path.index(i):]
        for v in cycle: ans[v] = len(cycle); state[v] = 2
        path = path[:path.index(i)]
    for v in reversed(path):            # tails add one step to the node after them
        ans[v] = ans[nxt[v]] + 1; state[v] = 2
return ans
`;

export const template = {
  category: 'Graph',
  pattern: 'Functional graph with cycle memo',
  templateName: 'functional-graph-memo',
  title: 'Count Visited Nodes in a Directed Graph',
  similarProblems: [
    { number: 2127, title: "Maximum Employees to Be Invited to a Meeting", relation: "similar_to", pattern: "functional graph with one outgoing edge per node" },
    { number: 2360, title: "Longest Cycle in a Graph", relation: "similar_to", pattern: "find cycles when each node has one outgoing edge" },
    { number: 142, title: "Linked List Cycle II", relation: "prerequisite", pattern: "detect where a walk enters a cycle" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Cycle size", text: "Every node on a cycle sees the whole cycle." },
    { name: "Tails", text: "Nodes before a cycle add their steps to the cycle answer." },
    { name: "Memo", text: "Each answer is computed once." },
  ],
  patterns: [
    { name: "One out-edge", text: "Each node has a single next node." },
    { name: "Cycle or chain", text: "A walk ends on a cycle or reaches an answered node." },
    { name: "Reuse answers", text: "Memoised values are added to the nodes along the walk." },
  ],
};
