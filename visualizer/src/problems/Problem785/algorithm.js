export function parseInput(text) {
  const g = JSON.parse(text)
  const err = 'Enter an adjacency list (JSON array of arrays) for 1-20 nodes: no self-loops, no duplicate neighbours, and every edge listed in both directions.'
  if (!Array.isArray(g) || g.length < 1 || g.length > 20) throw new Error(err)
  g.forEach((row, u) => {
    if (!Array.isArray(row) || new Set(row).size !== row.length) throw new Error(err)
    row.forEach(v => {
      if (!Number.isInteger(v) || v < 0 || v >= g.length || v === u || !g[v] || !Array.isArray(g[v]) || !g[v].includes(u)) throw new Error(err)
    })
  })
  return g
}
export function buildTrace(graph) {
  const n = graph.length
  const color = new Array(n).fill(-1)
  const snap = (extra) => ({ color: [...color], ...extra })
  const frames = [snap({ why: 'Nothing is coloured yet, so every node begins uncoloured.', phase: 'start', pythonLine: 3, activeLine: 1, u: -1, v: -1, queue: [], message: 'No node is coloured yet. Colours alternate 0/1 along every edge.' })]
  let result = true
  outer: for (let s = 0; s < n; s++) {
    if (color[s] !== -1) continue
    color[s] = 0
    const queue = [s]
    frames.push(snap({ why: 'A node with no colour starts a new part of the graph, so it gets colour 0.', phase: 'seed', pythonLine: 8, activeLine: 4, u: s, v: -1, queue: [...queue], message: `Node ${s} starts a new connected part of the graph, so give it colour 0.` }))
    for (let qi = 0; qi < queue.length; qi++) {
      const u = queue[qi]
      for (const v of graph[u]) {
        if (color[v] === -1) {
          color[v] = 1 - color[u]
          queue.push(v)
          frames.push(snap({ why: 'A neighbour with no colour must take the opposite colour, so the two always differ.', phase: 'color', pythonLine: 13, activeLine: 8, u, v, queue: [...queue], message: `Node ${v} has no colour yet, so it takes the opposite of node ${u}'s colour, ${color[v]}, and joins the queue.` }))
        } else if (color[v] === color[u]) {
          result = false
          frames.push(snap({ why: 'A neighbour with the same colour breaks the rule, so the graph cannot split into two sides.', phase: 'conflict', pythonLine: 15, activeLine: 10, u, v, queue: [...queue], compare: { left: { label: `Colour of node ${v}`, value: color[v] }, right: { label: `Colour of node ${u}`, value: color[u] }, op: '=', verdict: 'Same colour, so the graph is not bipartite.' }, message: `The edge from node ${u} to node ${v} joins two nodes of colour ${color[u]}. An odd cycle exists, so the graph is not bipartite.` }))
          break outer
        } else {
          frames.push(snap({ why: 'A coloured neighbour is fine when its colour is the opposite of this node.', phase: 'ok', pythonLine: 14, activeLine: 11, u, v, queue: [...queue], compare: { left: { label: `Colour of node ${v}`, value: color[v] }, right: { label: `Colour of node ${u}`, value: color[u] }, op: '≠', verdict: 'Opposite colours, so this edge is fine.' }, message: `Node ${v} already has colour ${color[v]}, the opposite of node ${u}, so this edge is fine.` }))
        }
      }
    }
  }
  frames.push(snap({ why: 'Every node has been checked, so the answer is known.', phase: 'done', pythonLine: (result ? 16 : 15), activeLine: result ? 12 : 10, u: -1, v: -1, queue: [], message: result ? 'Every edge joins two different colours, so the graph is bipartite.' : 'The graph is not bipartite.' }))
  return { input: graph, result, frames }
}
export const code = `set color[i] to -1 (uncoloured) for every node i
for each node s from 0 to n - 1
  if color[s] is already coloured then skip to the next s
  set color[s] to 0 and start a queue with s
  for each node u taken from the queue, in order
    for each neighbour v of u
      if color[v] is uncoloured then
        set color[v] to the opposite of color[u] and add v to the queue
      else if color[v] equals color[u] then
        return False
      otherwise the edge u-v is consistent
return True`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def is_bipartite(graph):
    n = len(graph)
    color = [-1] * n
    for s in range(n):
        if color[s] != -1:
            continue
        color[s] = 0
        queue = [s]
        for u in queue:
            for v in graph[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    queue.append(v)
                elif color[v] == color[u]:
                    return False
    return True
`
