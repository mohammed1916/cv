// Union-Find over the edges in input order. The first edge whose endpoints already share a root closes the cycle.
export const phases = [
  { id: 'init', label: 'Start', description: 'Give every node its own set: parent[i] = i and rank[i] = 1.' },
  { id: 'check', label: 'Find roots', description: 'Find the root of each endpoint of the current edge.' },
  { id: 'union', label: 'Union', description: 'The endpoints are in different sets, so merge them without creating a cycle.' },
  { id: 'done', label: 'Redundant edge', description: 'The endpoints already share a root, so this edge closes a cycle and is the answer.' },
]

// Official constraints: n == edges.length, 3 <= n <= 1000, each edge is [a, b] with 1 <= a < b <= n.
export function parseInput(text) {
  let edges
  try {
    edges = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Edges must be a JSON array of pairs, for example [[1,2],[1,3],[2,3]].')
  }
  if (!Array.isArray(edges)) throw new Error('edges must be a 2D array.')
  const n = edges.length
  if (n < 3 || n > 1000) throw new Error('The number of edges must be between 3 and 1000.')
  return edges.map((edge, index) => {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(Number.isInteger)) {
      throw new Error(`Edge ${index} must be a pair of integers.`)
    }
    const [a, b] = edge
    if (a < 1 || b > n || a >= b) throw new Error(`Edge ${index} must satisfy 1 <= a < b <= ${n}.`)
    return [a, b]
  })
}

export function buildTrace(edges) {
  const n = edges.length
  const parent = Array.from({ length: n + 1 }, (_, i) => i)
  const rank = Array(n + 1).fill(1)
  const frames = []
  const snap = (fields) => frames.push({ why: '', compare: null, ...fields, parent: [...parent], rank: [...rank] })
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }

  snap({ phase: 'init', edge: null, index: -1, roots: null, redundant: null, activeLine: 2,
    why: 'Each node starts as its own set, so any edge joining two nodes of one set must close a cycle.',
    message: `Start with ${n} nodes numbered 1 to ${n}. Each node is its own root.` })

  let answer = []
  for (let index = 0; index < n; index++) {
    const [u, v] = edges[index]
    const ru = find(u)
    const rv = find(v)
    snap({ phase: 'check', edge: [u, v], index, roots: [ru, rv], redundant: null, activeLine: 4,
      why: 'The roots show which set each endpoint belongs to, so we can tell if they already connect.',
      message: `Check edge ${u} and ${v}: the root of ${u} is ${ru}, and the root of ${v} is ${rv}.` })
    if (ru === rv) {
      answer = [u, v]
      snap({ phase: 'done', edge: [u, v], index, roots: [ru, rv], redundant: [u, v], activeLine: 5,
        why: 'Both ends already share a root, so this edge creates a cycle and is the redundant one.',
        compare: { left: { label: `Root of ${u}`, value: ru }, right: { label: `Root of ${v}`, value: rv }, op: '=', verdict: 'Same root, so this edge closes a cycle.' },
        message: `Both ends share root ${ru}, so edge ${u} and ${v} closes a cycle. It is the redundant edge.` })
      return { input: edges, result: answer, frames }
    }
    if (rank[ru] < rank[rv]) parent[ru] = rv
    else if (rank[ru] > rank[rv]) parent[rv] = ru
    else { parent[rv] = ru; rank[ru] += 1 }
    snap({ phase: 'union', edge: [u, v], index, roots: [ru, rv], redundant: null, activeLine: 6,
      why: 'Different roots mean the edge joins two sets without making a cycle, so the sets merge.',
      compare: { left: { label: `Root of ${u}`, value: ru }, right: { label: `Root of ${v}`, value: rv }, op: '≠', verdict: 'Different roots, so merge them.' },
      message: `Edge ${u} and ${v} have different roots, ${ru} and ${rv}, so join their sets.` })
  }

  // Unreachable under the official constraints (n edges on n nodes always contain a cycle).
  snap({ phase: 'done', edge: null, index: -1, roots: null, redundant: null, activeLine: 7,
    why: 'Every edge joined two different sets, so no cycle appeared.',
    message: 'No cycle found, so no redundant edge is returned.' })
  return { input: edges, result: answer, frames }
}

export const code = [
  'FUNCTION findRedundantConnection(edges)',
  '  parent[i] ← i and rank[i] ← 1 for every node i in 1..length(edges)',
  '  FOR EACH edge [u, v] IN edges, in input order',
  '    ru ← find(u); rv ← find(v)',
  '    IF ru = rv THEN RETURN [u, v]        // this edge closes a cycle',
  '    union ru and rv by rank',
  '  RETURN []',
]

export const python = `def find_redundant_connection(edges):
    n = len(edges)
    parent = list(range(n + 1))
    rank = [1] * (n + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return [u, v]
        if rank[ru] < rank[rv]:
            parent[ru] = rv
        elif rank[ru] > rank[rv]:
            parent[rv] = ru
        else:
            parent[rv] = ru
            rank[ru] += 1
    return []`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 10, 4: 11, 5: 12, 6: 14, 7: 21 }
