// Depth-first search from each unvisited node. Every search pass labels one connected component.
export const MAX_VISUAL_NODES = 12

export const phases = [
  { id: 'init', label: 'Build graph', description: 'Build the undirected adjacency lists. Each edge is recorded in both directions.' },
  { id: 'component', label: 'New component', description: 'The start node is unvisited, so it begins a new component. Count it and push the start node.' },
  { id: 'traverse', label: 'Visit node', description: 'Pop a node, mark it visited, and push its unvisited neighbours onto the stack.' },
  { id: 'done', label: 'Complete', description: 'Every node is visited. The count of search passes is the number of components.' },
]

// Input is JSON: { "n": node count, "edges": [[u, v], ...] } with nodes numbered 0 .. n-1.
// The node cap is an authored visual limit; official bounds are not verified here.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "n": node count, "edges": [[u, v], ...] }.')
  }
  if (!data || !Number.isInteger(data.n) || data.n < 1 || !Array.isArray(data.edges)) {
    throw new Error('Use { "n": node count (at least 1), "edges": [[u, v], ...] }.')
  }
  if (data.n > MAX_VISUAL_NODES) throw new Error(`Visual limit: at most ${MAX_VISUAL_NODES} nodes keeps the graph readable.`)
  for (const edge of data.edges) {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(node => Number.isInteger(node) && node >= 0 && node < data.n)) {
      throw new Error(`Each edge must be two node numbers from 0 to ${data.n - 1}.`)
    }
  }
  return { n: data.n, edges: data.edges.map(([u, v]) => [u, v]) }
}

export function buildTrace({ n, edges }) {
  const frames = []
  const graph = Array.from({ length: n }, () => [])
  const visited = new Set()
  const componentOf = Array(n).fill(null)
  let components = 0

  // Frames copy every list, so each one describes only its own moment.
  const snapshot = fields => ({
    n,
    edges: edges.map(edge => [...edge]),
    visited: [...visited].sort((x, y) => x - y),
    componentOf: [...componentOf],
    components,
    stack: [],
    activeNode: null,
    ...fields,
  })

  edges.forEach(([u, v]) => {
    graph[u].push(v)
    graph[v].push(u)
  })
  frames.push(snapshot({ phase: 'init', activeLine: 3, why: 'Adjacency lists let the search reach each neighbour directly.', message: `The graph is built: ${n} nodes and ${edges.length} edges, each stored in both directions.` }))

  for (let start = 0; start < n; start += 1) {
    if (visited.has(start)) continue
    components += 1
    const stack = [start]
    frames.push(snapshot({ phase: 'component', activeLine: 7, activeNode: start, stack: [...stack], why: 'The loop reached a node no earlier search visited, so it belongs to a new component.',
      message: `Node ${start} is unvisited, so it starts component ${components}.` }))

    while (stack.length > 0) {
      const node = stack.pop()
      if (visited.has(node)) continue
      visited.add(node)
      componentOf[node] = components
      for (const neighbour of graph[node]) if (!visited.has(neighbour)) stack.push(neighbour)
      frames.push(snapshot({ phase: 'traverse', activeLine: 11, activeNode: node, stack: [...stack], why: 'Marking the node now means it is never handled twice, and its neighbours can wait.',
        message: `Visit node ${node} and mark it as part of component ${components}. Its unvisited neighbours wait on the stack.` }))
    }
  }

  frames.push(snapshot({ phase: 'done', activeLine: 13, activeNode: null, stack: [], why: 'Each new search pass started a new component, so the pass count is the answer.',
    message: `All nodes are visited. There ${components === 1 ? 'is 1 connected component' : `are ${components} connected components`}.` }))
  return { input: { n, edges }, result: components, frames }
}

export const code = [
  'FUNCTION countComponents(n, edges)',
  '  graph ← n empty adjacency lists',
  '  FOR EACH (u, v) IN edges: add each endpoint to the other list',
  '  visited ← empty set; components ← 0',
  '  FOR start FROM 0 TO n − 1',
  '    IF start IS IN visited THEN CONTINUE',
  '    components ← components + 1; stack ← [start]',
  '    WHILE stack is not empty',
  '      node ← POP(stack)',
  '      IF node IS IN visited THEN CONTINUE',
  '      ADD node TO visited',
  '      PUSH every unvisited neighbour of node onto stack',
  '  RETURN components',
]

export const python = `def count_components(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    visited = set()
    components = 0
    for start in range(n):
        if start in visited:
            continue
        components += 1
        stack = [start]
        while stack:
            node = stack.pop()
            if node in visited:
                continue
            visited.add(node)
            for nb in graph[node]:
                if nb not in visited:
                    stack.append(nb)
    return components`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 6, 5: 8, 6: 9, 7: 11, 8: 13, 9: 14, 10: 15, 11: 17, 12: 18, 13: 21 }
