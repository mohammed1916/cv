// Graph Valid Tree with union-find: a graph is a tree when it has n - 1 edges and no edge joins two nodes
// that are already connected. Each accepted edge merges two components, so a cycle shows up as equal roots.

export const phases = [
  { id: 'count', label: 'Count edges', description: 'A tree on n nodes has exactly n - 1 edges. Any other count is rejected at once.' },
  { id: 'init', label: 'Own parents', description: 'Every node starts as the root of its own component.' },
  { id: 'find', label: 'Find roots', description: 'Follow parents to the root of each endpoint of the current edge.' },
  { id: 'union', label: 'Join', description: 'The endpoints are in different components, so attach one root under the other.' },
  { id: 'cycle', label: 'Cycle found', description: 'Both endpoints already share a root, so this edge would close a cycle.' },
  { id: 'done', label: 'Complete', description: 'The answer is true only if no cycle was found and the edge count was right.' },
]

// Official constraints (not checked against local-reference raw; the local statement file is a draft): 1 <= n <= 2000,
// 0 <= edges.length <= 5000, each edge names two nodes in 0..n-1. Unverified until a raw statement is checked.
const MAX_N = 2000
const MAX_EDGES = 5000

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array [n, edges], such as [5, [[0, 1], [1, 2]]].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2) throw new Error('Input must be a two-item array [n, edges].')
  const [n, edges] = parsed
  if (!Number.isInteger(n) || n < 1 || n > MAX_N) throw new Error(`n must be an integer from 1 to ${MAX_N}.`)
  if (!Array.isArray(edges) || edges.length > MAX_EDGES) throw new Error(`edges must be a list of at most ${MAX_EDGES} pairs.`)
  for (const edge of edges) {
    if (!Array.isArray(edge) || edge.length !== 2) throw new Error('Each edge must be a pair [a, b].')
    const [a, b] = edge
    if (![a, b].every(node => Number.isInteger(node) && node >= 0 && node < n)) throw new Error(`Edge endpoints must be integers from 0 to ${n - 1}.`)
  }
  return [n, edges]
}

export function buildTrace(parsed) {
  const [n, edges] = parsed
  const frames = []
  const accepted = []
  let parent = []
  let components = n
  const push = fields => frames.push({
    edge: null, roots: null, output: null, why: null, compare: null,
    parent: [...parent], components, accepted: accepted.map(edge => [...edge]),
    ...fields,
  })

  push({ phase: 'count', activeLine: 2, why: 'A tree needs exactly n minus 1 edges, so the edge count is the first check.', compare: { left: { label: 'Edges given', value: edges.length }, right: { label: 'Edges in a tree', value: n - 1 }, op: edges.length === n - 1 ? '=' : '≠', verdict: edges.length === n - 1 ? 'The count matches, so keep checking.' : 'The count is wrong, so it is not a tree.' }, message: `The graph has ${edges.length} edges. A tree with ${n} nodes needs ${n - 1}.` })
  if (edges.length !== n - 1) {
    push({ phase: 'done', activeLine: 2, output: false, why: 'A wrong edge count rules out a tree immediately, so the answer is false.', message: `A tree with ${n} nodes needs ${n - 1} edges, so this graph is not a tree.` })
    return { input: parsed, result: false, frames }
  }

  parent = Array.from({ length: n }, (_, index) => index)
  push({ phase: 'init', activeLine: 3, why: 'Each node starts as its own root, so every node is a separate group.', message: `Start with ${n} separate components.` })

  const find = node => {
    while (parent[node] !== node) {
      parent[node] = parent[parent[node]]
      node = parent[node]
    }
    return node
  }

  for (const [a, b] of edges) {
    const ra = find(a)
    const rb = find(b)
    push({ phase: 'find', activeLine: 5, edge: [a, b], roots: [ra, rb], why: 'Equal roots would mean both ends are already connected, so we compare the roots of the endpoints.', compare: { left: { label: `Root of ${a}`, value: ra }, right: { label: `Root of ${b}`, value: rb }, op: ra === rb ? '=' : '≠', verdict: ra === rb ? 'Same root, so this edge closes a cycle.' : 'Different roots, so the edge can join them.' }, message: `The edge from node ${a} to node ${b} has group roots ${ra} and ${rb}.` })
    if (ra === rb) {
      push({ phase: 'cycle', activeLine: 6, edge: [a, b], roots: [ra, rb], output: false, why: 'Equal roots mean both ends are already connected, so this new edge would form a cycle.', compare: { left: { label: `Root of ${a}`, value: ra }, right: { label: `Root of ${b}`, value: rb }, op: '=', verdict: 'Same root, so this edge closes a cycle.' }, message: `Both ends already share root ${ra}, so the edge from ${a} to ${b} closes a cycle.` })
      return { input: parsed, result: false, frames }
    }
    parent[ra] = rb
    components -= 1
    accepted.push([a, b])
    push({ phase: 'union', activeLine: 7, edge: [a, b], roots: [ra, rb], why: 'Different roots mean different groups, so joining them adds an edge without creating a cycle.', message: `Join the two groups by attaching root ${ra} under root ${rb}; ${components} component${components === 1 ? ' remains' : 's remain'}.` })
  }

  push({ phase: 'done', activeLine: 8, output: true, why: 'The edges join every node without a cycle, and the count is right, so the graph is a tree.', message: 'No cycle appeared, and the edge count is exactly one less than the node count, so the graph is a tree.' })
  return { input: parsed, result: true, frames }
}

export const code = [
  'FUNCTION validTree(n, edges)',
  '  IF length(edges) ≠ n − 1 THEN RETURN false',
  '  parent ← [0, 1, …, n − 1]',
  '  FOR EACH (a, b) IN edges',
  '    ra ← find(a), rb ← find(b)',
  '    IF ra = rb THEN RETURN false',
  '    parent[ra] ← rb',
  '  RETURN true',
]

export const python = `def valid_tree(n, edges):
    if len(edges) != n - 1:
        return False
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        parent[ra] = rb
    return True`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 12, 5: 13, 6: 14, 7: 16, 8: 17 }
