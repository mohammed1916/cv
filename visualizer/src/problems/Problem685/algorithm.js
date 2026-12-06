export function parseInput(text) {
  const edges = JSON.parse(text)
  if (!Array.isArray(edges) || edges.length < 3 || edges.length > 20) throw new Error('Enter 3–20 edges as JSON pairs [u, v] over nodes 1 to n, where n is the number of edges.')
  const n = edges.length
  for (const edge of edges) {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(v => Number.isInteger(v) && v >= 1 && v <= n)) throw new Error(`Each edge must join two nodes from 1 to ${n}.`)
    if (edge[0] === edge[1]) throw new Error('Self-loops are not allowed.')
  }
  return edges
}

// First find a node with two incoming edges (if any). Then union-find over all edges, skipping the second of
// those two; a cycle that remains means the first of them must go, otherwise the second one closes the cycle.
export function buildTrace(edges) {
  const n = edges.length
  const parentOf = Array(n + 1).fill(0)
  let first = null, second = null
  const frames = [{ phase: 'start', dsu: Array.from({ length: n }, (_, i) => i + 1), edge: null, candidates: null, activeLine: L('const parentOf = Array'), pythonLine: P('parent = [0]'), why: 'We do this step and repeat it over every edge until a cycle is found. First look for a node with two parents: if one exists, one of its two edges must be removed.', message: 'Look for a node that has two parents.' }]
  for (const [edgeIndex, [u, v]] of edges.entries()) {
    if (parentOf[v] !== 0) {
      first = [parentOf[v], v]
      second = [u, v]
      frames.push({ phase: 'twoParents', edgeIndex, pass: 1, firstIndex: edges.findIndex(([a, b]) => a === first[0] && b === first[1]), dsu: Array.from({ length: n }, (_, i) => i + 1), edge: [u, v], candidates: [first, second], activeLine: L('first = [parentOf[v], v]'), pythonLine: P('first = [parent[v], v]'), why: `Node ${v} already had parent ${first[0]} when ${u} → ${v} arrived, so ${v} now has two incoming edges. One of them must be removed, so both are kept as candidates.`,
      compare: { left: { label: `Parent of ${v} before`, value: first[0] }, right: { label: 'Unset parent', value: 0 }, op: '≠', verdict: 'Already set, so this node has two parents.' },
      message: `Node ${v} has two parents: ${first[0]} and ${u}.` })
    } else parentOf[v] = u
  }
  const root = Array.from({ length: n + 1 }, (_, i) => i)
  const find = x => (root[x] === x ? x : (root[x] = find(root[x])))
  const snapshot = () => Array.from({ length: n }, (_, i) => find(i + 1))
  let result = null
  for (const [edgeIndex, [u, v]] of edges.entries()) {
    if (second && u === second[0] && v === second[1]) {
      frames.push({ phase: 'skip', edgeIndex, pass: 2, dsu: snapshot(), edge: [u, v], candidates: second ? [first, second] : null, activeLine: L('if (second && u === second[0]'), pythonLine: P('if second and'), why: `${u} → ${v} is the second candidate, so it is set aside. Every other edge is joined first, and the set-joining check decides which candidate is removed.`,
      compare: { left: { label: 'Edge source', value: u }, right: { label: 'Candidate source', value: second[0] }, op: '=', verdict: 'Same edge as the second candidate, so skip it.' },
      message: `Skip ${u} → ${v} for now; it is the second candidate.` })
      continue
    }
    const ru = find(u), rv = find(v)
    if (ru === rv) {
      result = first ?? [u, v]
      frames.push({ phase: 'cycle', edgeIndex, pass: 2, roots: [ru, rv], dsu: snapshot(), edge: [u, v], candidates: second ? [first, second] : null, result, activeLine: L('if (ru === rv)'), pythonLine: P('if ru == rv'), why: `The loop stops here because ${u} and ${v} already share a root (${ru}), so ${u} → ${v} closes a cycle. The first candidate ${result[0]} → ${result[1]} is the edge that must go.`,
      compare: { left: { label: `Root of ${u}`, value: ru }, right: { label: `Root of ${v}`, value: rv }, op: '=', verdict: 'Same root, so the edge closes a cycle.' },
      message: `${u} → ${v} closes a cycle, so ${result[0]} → ${result[1]} is the edge to remove.` })
      break
    }
    root[rv] = ru
    frames.push({ phase: 'union', edgeIndex, pass: 2, roots: [ru, rv], dsu: snapshot(), edge: [u, v], candidates: second ? [first, second] : null, activeLine: L('root[rv] = ru'), pythonLine: P('root[rv] = ru'), why: `Roots ${ru} and ${rv} differ, so ${u} → ${v} joins two sets without a cycle. Root ${rv} is attached under ${ru}.`,
      compare: { left: { label: `Root of ${u}`, value: ru }, right: { label: `Root of ${v}`, value: rv }, op: '≠', verdict: 'Different roots, so the edge is safe to join.' },
      message: `Join ${u} and ${v} without a cycle.` })
  }
  if (result === null) result = second
  frames.push({ phase: 'done', dsu: snapshot(), edge: null, candidates: null, result, activeLine: L('return second'), pythonLine: P('return second'), why: `The loop stops here because every edge has been processed. The edge to remove is ${result[0]} → ${result[1]}, which leaves a rooted tree.`, message: `Remove ${result[0]} → ${result[1]}.` })
  return { input: edges, result, frames }
}

const SOURCE = `function findRedundantDirectedConnection(edges) {
  const n = edges.length
  const parentOf = Array(n + 1).fill(0)
  let first = null
  let second = null
  for (const [u, v] of edges) {
    if (parentOf[v] !== 0) {
      first = [parentOf[v], v]
      second = [u, v]
    } else {
      parentOf[v] = u
    }
  }
  const root = Array.from({ length: n + 1 }, (_, i) => i)
  const find = x => (root[x] === x ? x : (root[x] = find(root[x])))
  for (const [u, v] of edges) {
    if (second && u === second[0] && v === second[1]) continue
    const ru = find(u)
    const rv = find(v)
    if (ru === rv) return first ?? [u, v]
    root[rv] = ru
  }
  return second
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def find_redundant_directed_connection(edges):
    n = len(edges)
    parent = [0] * (n + 1)
    first = second = None
    for u, v in edges:
        if parent[v] != 0:
            first = [parent[v], v]
            second = [u, v]
        else:
            parent[v] = u
    root = list(range(n + 1))

    def find(x):
        while root[x] != x:
            x = root[x]
        return x

    for u, v in edges:
        if second and u == second[0] and v == second[1]:
            continue
        ru, rv = find(u), find(v)
        if ru == rv:
            return first if first else [u, v]
        root[rv] = ru
    return second`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
