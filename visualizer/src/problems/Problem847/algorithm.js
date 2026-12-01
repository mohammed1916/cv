export function parseInput(text) {
  const g = JSON.parse(text)
  const n = Array.isArray(g) ? g.length : 0
  if (n < 1 || n > 7) throw new Error('Enter a JSON adjacency list for 1-7 nodes (visualization cap: 7 nodes, 896 BFS states).')
  for (let i = 0; i < n; i++) {
    if (!Array.isArray(g[i]) || g[i].some(v => !Number.isInteger(v) || v < 0 || v >= n || v === i) || new Set(g[i]).size !== g[i].length) throw new Error(`Neighbours of node ${i} must be distinct node numbers in 0..${n - 1}, excluding the node itself.`)
    for (const v of g[i]) if (!g[v].includes(i)) throw new Error(`Graph must be undirected: ${i} lists ${v} but ${v} does not list ${i}.`)
  }
  const seen = new Set([0]); const st = [0]
  while (st.length) { const u = st.pop(); for (const v of g[u]) if (!seen.has(v)) { seen.add(v); st.push(v) } }
  if (seen.size !== n) throw new Error('Graph must be connected.')
  return g
}
const bits = (mask, n) => mask.toString(2).padStart(n, '0')
export function buildTrace(graph) {
  const n = graph.length
  const full = (1 << n) - 1
  const queue = [], seen = new Set()
  for (let i = 0; i < n; i++) { queue.push([1 << i, i, 0]); seen.add((1 << i) * 8 + i) }
  let head = 0
  const frames = []
  const push = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, mask: 0, node: -1, dist: 0, queueLen: queue.length - head, queueHead: queue.slice(head, head + 6).map(([m, v, d]) => `${bits(m, n)}@${v}:${d}`), seenCount: seen.size, ...extra })
  push('start', 3, `Every node is a possible start: seed the queue with the ${n} states (mask with only that node, node, distance 0). A state is (set of nodes visited, node we stand on).`, { pythonLine: 7,
    why: `We do this step and repeat it, taking the oldest state from the queue, until a state has every node visited. Each of the ${n} nodes can be the start, so each one is queued with distance 0 and only itself visited.` })
  while (head < queue.length) {
    const [mask, node, dist] = queue[head++]
    const visited = bits(mask, n).replace(/0/g, '').length
    if (mask === full) {
      push('found', 7, `State mask ${bits(mask, n)} has every node visited after ${dist} edge${dist === 1 ? '' : 's'}. BFS reaches states in order of distance, so ${dist} is the minimum.`, { pythonLine: 11, mask, node, dist,
        why: `The loop stops here because this state has all ${n} nodes visited, which is the full mask. The queue hands out states in order of distance, so ${dist} edge${dist === 1 ? '' : 's'} is the shortest possible.`,
        compare: { left: { label: 'Visited nodes', value: visited }, right: { label: 'All nodes', value: n }, op: '==', verdict: 'Every node is visited, so this walk is complete.' } })
      push('done', 7, `Shortest path length: ${dist}.`, { pythonLine: 11, mask, node, dist,
        why: `The search stops here with a shortest path of ${dist} edge${dist === 1 ? '' : 's'}. No later state can be shorter, so there is no backtracking to do.` })
      return { input: graph.map(r => [...r]), result: dist, frames }
    }
    push('pop', 6, `Pop state (mask ${bits(mask, n)}, node ${node}) at distance ${dist}; ${n - visited} node(s) still unvisited.`, { pythonLine: 9, mask, node, dist,
      why: `We take the oldest state, at distance ${dist}: standing on node ${node} with ${visited} of ${n} nodes visited. It is not full yet, so we try each neighbour of ${node} from here.`,
      compare: { left: { label: 'Visited nodes', value: visited }, right: { label: 'All nodes', value: n }, op: '<', verdict: 'Not everything is visited yet, so keep expanding.' } })
    for (const nxt of graph[node]) {
      const nm = mask | (1 << nxt)
      if (!seen.has(nm * 8 + nxt)) {
        seen.add(nm * 8 + nxt); queue.push([nm, nxt, dist + 1])
        push('push', 11, `Move to ${nxt}: new state (mask ${bits(nm, n)}, node ${nxt}) at distance ${dist + 1}; enqueue it.`, { pythonLine: 16, mask: nm, node: nxt, dist: dist + 1, from: node,
          why: `Moving from ${node} to ${nxt} adds ${nxt} to the visited set, giving mask ${bits(nm, n)}. This exact state (mask and node) has not been seen, so it is new and goes to the back of the queue at distance ${dist + 1}.` })
      } else push('skip', 12, `Move to ${nxt} gives state (mask ${bits(nm, n)}, node ${nxt}) which was already seen at an equal or shorter distance: skip.`, { pythonLine: 14, mask, node, dist, from: node,
        why: `Moving from ${node} to ${nxt} would give mask ${bits(nm, n)} on node ${nxt}, but that state was already seen at an equal or shorter distance. Adding it again cannot give a shorter path, so we skip it.` })
    }
  }
  push('done', 13, 'Queue exhausted (only possible for an empty graph): return 0.', { pythonLine: 17,
    why: 'The loop stops here because the queue is empty. Every reachable state was explored without finding a full mask, so the result is 0.' })
  return { input: graph.map(r => [...r]), result: 0, frames }
}
export const code = `function shortestPathLength(graph)
  set n to the number of nodes and full to the bit mask with all n bits set
  create a queue holding the state (only node i visited, node i, distance 0) for every i
  mark those starting states as seen
  while the queue is not empty
    pop the front state (mask, node, dist)
    if mask equals full then return dist
    for each neighbour nxt of node
      set nm to mask with the bit for nxt added
      if state (nm, nxt) is not seen then
        mark it seen and push (nm, nxt, dist + 1)
      otherwise skip this neighbour
  return 0`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `from collections import deque

def shortest_path_length(graph):
    n = len(graph)
    full = (1 << n) - 1
    queue = deque((1 << i, i, 0) for i in range(n))
    seen = {(1 << i, i) for i in range(n)}
    while queue:
        mask, node, dist = queue.popleft()
        if mask == full:
            return dist
        for nxt in graph[node]:
            nm = mask | (1 << nxt)
            if (nm, nxt) not in seen:
                seen.add((nm, nxt))
                queue.append((nm, nxt, dist + 1))
    return 0
`
