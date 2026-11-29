// Leaf peeling: remove every current leaf layer until at most two nodes remain.
// Those last nodes are the centres, which minimise the height of the tree.

export const phases = [
  { id: 'init', label: 'Leaves', description: 'Find every node with exactly one neighbour. These are the outermost leaves.' },
  { id: 'layer', label: 'Remove layer', description: 'Mark the current leaf layer as removed and lower the count of remaining nodes.' },
  { id: 'trim', label: 'Update neighbour', description: 'Lower the degree of each surviving neighbour; one that drops to a single neighbour joins the next layer.' },
  { id: 'done', label: 'Centres', description: 'At most two nodes remain. They are the roots that give minimum height.' },
]

// Visual limit (labelled): the layer view draws every node, so it accepts up to 60 nodes.
// Official constraints: 1 <= n <= 2 * 10^4, edges.length = n - 1, 0 <= a, b < n, a != b, and a tree.
export function parseInput(text) {
  let data
  try {
    data = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Input must be JSON such as {"n": 4, "edges": [[1, 0], [1, 2], [1, 3]]}.')
  }
  if (!data || typeof data !== 'object' || !Number.isInteger(data.n) || !Array.isArray(data.edges)) {
    throw new Error('Use {"n": …, "edges": [[a, b], …]} with an integer n.')
  }
  const { n } = data
  if (n < 1 || n > 20000) throw new Error('n must be between 1 and 20000.')
  if (n > 60) throw new Error('Visual limit: this view shows up to 60 nodes.')
  if (data.edges.length !== n - 1) throw new Error('A tree with n nodes has exactly n − 1 edges.')
  const edges = data.edges.map(edge => {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(Number.isInteger)) throw new Error('Each edge must be a pair of integers.')
    const [a, b] = edge
    if (a < 0 || b < 0 || a >= n || b >= n || a === b) throw new Error('Edge endpoints must be distinct nodes in 0..n−1.')
    return [a, b]
  })
  // With n − 1 edges, connectivity is exactly what makes the graph a tree.
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = x => (parent[x] === x ? x : (parent[x] = find(parent[x])))
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b)
    if (ra === rb) throw new Error('The edges contain a cycle, so they do not form a tree.')
    parent[ra] = rb
  }
  return { n, edges }
}

export function buildTrace({ n, edges }) {
  const frames = []
  const result = []
  if (n <= 2) {
    const all = Array.from({ length: n }, (_, i) => i)
    frames.push({ phase: 'done', activeLine: 2, why: 'With two or fewer nodes, no peeling is needed because every node is already a centre.', compare: { left: { label: 'Nodes', value: n }, right: { label: 'Small-case limit', value: 2 }, op: '<=', verdict: 'Two or fewer nodes, so every node is a centre.' }, message: `${n} node${n === 1 ? '' : 's'}: every node is a centre.`,
      removed: Array(n).fill(false), degree: Array(n).fill(0), leaves: all, nextLeaves: [], remaining: n, active: null, neighbor: null })
    return { input: { n, edges }, result: all, frames, edgesList: edges }
  }

  const adj = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a) }
  const degree = adj.map(list => list.length)
  const removed = Array(n).fill(false)
  let leaves = []
  for (let i = 0; i < n; i++) if (degree[i] === 1) leaves.push(i)
  let remaining = n

  const snap = fields => frames.push({
    removed: [...removed], degree: [...degree], leaves: [...leaves], remaining,
    nextLeaves: [], active: null, neighbor: null, why: null, compare: null, ...fields,
  })

  snap({ phase: 'init', activeLine: 4, why: 'Leaves have one neighbour, so they are the outermost nodes and are peeled first.', message: `Leaves ${leaves.join(', ')} form the first layer, and ${n} nodes remain.` })
  while (remaining > 2) {
    remaining -= leaves.length
    for (const leaf of leaves) removed[leaf] = true
    snap({ phase: 'layer', activeLine: 8, why: 'Every current leaf is removed together, because they all sit on the same outer layer.', message: `Remove the leaves ${leaves.join(', ')}; ${remaining} nodes remain.` })
    const next = []
    for (const leaf of leaves) {
      for (const neighbor of adj[leaf]) {
        if (removed[neighbor]) continue
        degree[neighbor] -= 1
        if (degree[neighbor] === 1) next.push(neighbor)
        snap({ phase: 'trim', activeLine: 11, active: leaf, neighbor, nextLeaves: [...next], why: 'Removing a leaf takes one link away from its neighbour, so that neighbour degree must be lowered.', compare: { left: { label: `Links at node ${neighbor}`, value: degree[neighbor] }, right: { label: 'One link', value: 1 }, op: degree[neighbor] === 1 ? '=' : '≠', verdict: degree[neighbor] === 1 ? 'Now a single link, so it joins the next layer.' : 'More than one link, so it stays.' },
          message: `Leaf ${leaf} lowers the number of links at node ${neighbor} to ${degree[neighbor]}${degree[neighbor] === 1 ? ', so it joins the next layer' : ''}.` })
      }
    }
    leaves = next
  }
  result.push(...leaves.slice().sort((x, y) => x - y))
  snap({ phase: 'done', activeLine: 13, leaves: [...result], why: 'The loop stops at two or fewer nodes, and those middle nodes minimise the height.', compare: { left: { label: 'Nodes remaining', value: remaining }, right: { label: 'Limit', value: 2 }, op: '<=', verdict: 'Two or fewer remain, so these are the centres.' }, message: `${result.length === 1 ? 'Centre' : 'Centres'} ${result.join(', ')} ${result.length === 1 ? 'minimises' : 'minimise'} the height.` })
  return { input: { n, edges }, result, frames, edgesList: edges }
}

// Pseudocode, one entry per line. Line numbers are the ones frames highlight.
export const code = [
  'FUNCTION findMinHeightTrees(n, edges)',
  '  IF n ≤ 2 THEN RETURN every node',
  '  build adjacency lists and degree[i] for each node',
  '  leaves ← nodes with degree 1',
  '  remaining ← n',
  '  WHILE remaining > 2',
  '    remaining ← remaining − size(leaves)',
  '    mark every leaf in leaves as removed',
  '    FOR EACH leaf IN leaves',
  '      FOR EACH neighbor OF leaf NOT removed',
  '        degree[neighbor] ← degree[neighbor] − 1; IF it is 1, add to next',
  '    leaves ← next',
  '  RETURN leaves',
]

export const python = `def find_min_height_trees(n, edges):
    if n <= 2:
        return list(range(n))
    adj = [set() for _ in range(n)]
    for a, b in edges:
        adj[a].add(b)
        adj[b].add(a)
    degree = [len(neighbors) for neighbors in adj]
    leaves = [i for i in range(n) if degree[i] == 1]
    removed = [False] * n
    remaining = n
    while remaining > 2:
        remaining -= len(leaves)
        for leaf in leaves:
            removed[leaf] = True
        next_leaves = []
        for leaf in leaves:
            for neighbor in adj[leaf]:
                if not removed[neighbor]:
                    degree[neighbor] -= 1
                    if degree[neighbor] == 1:
                        next_leaves.append(neighbor)
        leaves = next_leaves
    return leaves`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 9, 5: 11, 6: 12, 7: 13, 8: 14, 9: 17, 10: 18, 11: 20, 12: 23, 13: 24 }
