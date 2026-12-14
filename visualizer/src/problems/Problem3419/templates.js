// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "from collections import deque\n\ndef minMaxWeight(n, edges, threshold):\n    # Each node keeps only its BFS parent edge (one outgoing edge), which fits any threshold >= 1.\n    weights = sorted({w for _, _, w in edges})\n    lo, hi, answer = 0, len(weights) - 1, -1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if reaches_zero(n, edges, weights[mid]):\n            answer = weights[mid]\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return answer\n\ndef reaches_zero(n, edges, limit):\n    rev = [[] for _ in range(n)]\n    for u, v, w in edges:\n        if w <= limit:\n            rev[v].append(u)\n    seen = [False] * n\n    seen[0] = True\n    queue = deque([0])\n    while queue:\n        v = queue.popleft()\n        for u in rev[v]:\n            if not seen[u]:\n                seen[u] = True\n                queue.append(u)\n    return all(seen)\n";

export const template = {
  category: "Binary Search",
  pattern: "Binary Search + Graph",
  templateName: "minimize-the-maximum-edge-weight-of-graph",
  title: "Minimize the Maximum Edge Weight of Graph",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Binary search the maximum edge weight; for each candidate, check with a reverse BFS from node 0 that every node can still reach 0." }],
};
