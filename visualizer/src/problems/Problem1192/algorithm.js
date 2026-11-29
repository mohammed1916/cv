export function parseInput(text) {
  const input = JSON.parse(text)
  const err = 'Enter {"n": 2 to 12, "connections": [[u, v], ...]}: nodes 0 to n-1, no self-loops, no repeated edges, and the network must be connected.'
  if (!input || typeof input !== 'object' || !Number.isInteger(input.n) || input.n < 2 || input.n > 12 || !Array.isArray(input.connections)) throw new Error(err)
  const { n } = input
  const seen = new Set()
  for (const edge of input.connections) {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(Number.isInteger)) throw new Error(err)
    const [u, v] = edge
    if (u < 0 || v < 0 || u >= n || v >= n || u === v) throw new Error(err)
    const key = `${Math.min(u, v)},${Math.max(u, v)}`
    if (seen.has(key)) throw new Error(err)
    seen.add(key)
  }
  const adj = Array.from({ length: n }, () => [])
  for (const [u, v] of input.connections) { adj[u].push(v); adj[v].push(u) }
  const reached = new Set([0]), queue = [0]
  for (let i = 0; i < queue.length; i++) for (const v of adj[queue[i]]) if (!reached.has(v)) { reached.add(v); queue.push(v) }
  if (reached.size !== n) throw new Error(err)
  return { n, connections: input.connections.map(([u, v]) => [u, v]) }
}

export function buildTrace(input) {
  const { n, connections } = input
  const graph = Array.from({ length: n }, () => [])
  for (const [u, v] of connections) { graph[u].push(v); graph[v].push(u) }
  const disc = Array(n).fill(-1), low = Array(n).fill(-1)
  const stack = [], finished = [], bridges = []
  let timer = 0
  const snap = extra => ({ disc: [...disc], low: [...low], stack: [...stack], finished: [...finished], bridges: bridges.map(b => [...b]), timer, ...extra })
  const frames = [snap({ phase: 'start', why: 'A depth-first walk from node 0 visits every node, and disc and low record when each was reached.', activeLine: L('set timer to 0'), pythonLine: PY('timer = 0'), u: -1, v: -1, message: 'Start a depth-first search at node 0. disc is the visit time; low is the earliest time a node can reach back up the tree.' })]
  const visit = (u, parent) => {
    disc[u] = low[u] = timer++
    stack.push(u)
    frames.push(snap({ phase: 'enter', why: 'A new node gets a visit time, and its low starts equal to it since nothing is known yet.', activeLine: L('set disc[u]'), pythonLine: PY('disc[u] = low[u] = timer'), u, v: -1, message: `Visit node ${u}. Its disc and low both start at ${disc[u]}.` }))
    for (const v of graph[u]) {
      if (v === parent) {
        frames.push(snap({ phase: 'parent', why: 'The edge we came in on is not a second route, so it must be skipped.', compare: { left: { label: `Neighbour ${v}`, value: v }, right: { label: `Parent of ${u}`, value: parent }, op: '=', verdict: 'It is the parent, so skip it.' }, activeLine: L('if v is parent'), pythonLine: PY('if v == parent'), u, v, message: `Node ${v} is the parent of node ${u}, so skip that edge.` }))
        continue
      }
      if (disc[v] === -1) {
        frames.push(snap({ phase: 'descend', why: 'An unseen neighbour is a tree edge, so the search must go down it to learn its low value.', compare: { left: { label: `Visit time of ${v}`, value: disc[v] }, right: { label: 'Unseen', value: -1 }, op: '=', verdict: 'Unseen, so go down this edge.' }, activeLine: L('call visit(v, u)'), pythonLine: PY('visit(v, u)'), u, v, message: `Node ${v} is unseen, so go down the tree edge from ${u} to ${v}.` }))
        visit(v, u)
        low[u] = Math.min(low[u], low[v])
        frames.push(snap({ phase: 'return', why: 'The child\'s low tells us how far back its subtree can reach, so we pass it up.', activeLine: L('set low[u] to the smaller of low[u] and low[v]'), pythonLine: PY('low[u] = min(low[u], low[v])'), u, v, message: `Back at node ${u} from node ${v}. Its low becomes ${low[u]}.` }))
        if (low[v] > disc[u]) {
          bridges.push([Math.min(u, v), Math.max(u, v)])
          frames.push(snap({ phase: 'bridge', why: 'If the child cannot reach back above this node, removing the edge would disconnect it.', compare: { left: { label: `Low of ${v}`, value: low[v] }, right: { label: `Disc of ${u}`, value: disc[u] }, op: '>', verdict: 'Greater, so this edge is a bridge.' }, activeLine: L('if low[v] is greater'), pythonLine: PY('if low[v] > disc[u]'), u, v, message: `Node ${v}'s low is ${low[v]}, later than node ${u}'s disc of ${disc[u]}. Nothing below ${v} reaches ${u} or above, so this edge is a bridge.` }))
        }
      } else {
        low[u] = Math.min(low[u], disc[v])
        frames.push(snap({ phase: 'back', why: 'Reaching an already visited node gives a loop back, so it can lower low.', compare: { left: { label: `Visit time of ${v}`, value: disc[v] }, right: { label: 'Unseen', value: -1 }, op: '≠', verdict: 'Already visited, so it is a back edge.' }, activeLine: L('set low[u] to the smaller of low[u] and disc[v]'), pythonLine: PY('low[u] = min(low[u], disc[v])'), u, v, message: `Node ${v} was already visited, so the edge from ${u} to ${v} is a back edge. Node ${u}'s low becomes ${low[u]}.` }))
      }
    }
    stack.pop()
    finished.push(u)
    frames.push(snap({ phase: 'finish', why: 'All neighbours are handled, so this node\'s subtree is complete and we step back.', activeLine: L('for each neighbour'), pythonLine: PY('for v in graph[u]'), u, v: -1, message: `All neighbours of node ${u} are handled, so node ${u} is finished.` }))
  }
  visit(0, -1)
  bridges.sort((x, y) => x[0] - y[0] || x[1] - y[1])
  frames.push(snap({ phase: 'done', why: 'The search has covered the whole network, so every bridge found is final.', activeLine: L('return bridges'), pythonLine: PY('return sorted(bridges)'), u: -1, v: -1, message: `Bridges found: ${bridges.map(([a, b]) => `from ${a} to ${b}`).join(', ') || 'none'}.` }))
  return { input: { n, connections }, result: bridges.map(b => [...b]), frames }
}

export const code = `critical connections of an n-node connected network:
  build an undirected adjacency list from connections
  set timer to 0; set disc[i] to unseen for every node; bridges to empty
  call visit on node 0 with no parent
  return bridges

visit(u, parent):
  set disc[u] and low[u] to timer, then add 1 to timer
  for each neighbour v of u:
    if v is parent then skip v
    else if disc[v] is unseen then
      call visit(v, u)
      set low[u] to the smaller of low[u] and low[v]
      if low[v] is greater than disc[u] then add edge u-v to bridges
    else
      set low[u] to the smaller of low[u] and disc[v]`.split('\n').map((text, index) => ({ line: index + 1, text }))
function L(s) { const i = code.findIndex(c => c.text.includes(s)); if (i < 0) throw new Error(`no pseudocode line: ${s}`); return i + 1 }

export const python = `def critical_connections(n, connections):
    graph = [[] for _ in range(n)]
    for u, v in connections:
        graph[u].append(v)
        graph[v].append(u)
    disc = [-1] * n
    low = [0] * n
    timer = 0
    bridges = []

    def visit(u, parent):
        nonlocal timer
        disc[u] = low[u] = timer
        timer += 1
        for v in graph[u]:
            if v == parent:
                continue
            if disc[v] == -1:
                visit(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append([min(u, v), max(u, v)])
            else:
                low[u] = min(low[u], disc[v])

    visit(0, -1)
    return sorted(bridges)
`

const PY = (s, nth = 0) => {
  let hits = -1
  const i = python.split('\n').findIndex(line => line.includes(s) && ++hits === nth)
  if (i < 0) throw new Error(`no Python line: ${s}`)
  return i + 1
}
