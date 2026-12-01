export const code = `function leadsToDestination(n, edges, source, destination) {
  const outgoing = Array.from({ length: n }, () => [])
  for (const [u, v] of edges) outgoing[u].push(v)
  const mark = new Array(n).fill(0)
  function visit(node) {
    if (mark[node] === 1) return false
    if (mark[node] === 2) return true
    mark[node] = 1
    let ok
    if (outgoing[node].length === 0) {
      ok = node === destination
    } else if (node === destination) {
      ok = false
    } else {
      ok = true
      for (const next of outgoing[node]) {
        if (!visit(next)) {
          ok = false
          break
        }
      }
    }
    if (ok) mark[node] = 2
    return ok
  }
  return visit(source)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def leads_to_destination(n, edges, source, destination):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
    state = [0] * n

    def visit(node):
        if state[node] == 1:
            return False
        if state[node] == 2:
            return True
        state[node] = 1
        if not graph[node]:
            ok = node == destination
        elif node == destination:
            ok = False
        else:
            ok = all(visit(nxt) for nxt in graph[node])
        if ok:
            state[node] = 2
        return ok

    return visit(source)


if __name__ == "__main__":
    print(leads_to_destination(4, [[0, 1], [0, 2], [1, 3], [2, 3]], 0, 3))
`

const PY_LINES = python.split('\n')
const L = text => {
  const index = code.findIndex(item => item.text.includes(text))
  if (index < 0) throw new Error(`Missing pseudocode line: ${text}`)
  return index + 1
}
const P = text => {
  const index = PY_LINES.findIndex(item => item.includes(text))
  if (index < 0) throw new Error(`Missing python line: ${text}`)
  return index + 1
}

const MAX_NODES = 8
const MAX_EDGES = 12

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with n, edges, source and destination.')
  const { n, edges, source, destination } = input
  if (!Number.isInteger(n) || n < 1 || n > MAX_NODES) throw new Error(`Use 1 to ${MAX_NODES} nodes numbered from 0.`)
  if (!Array.isArray(edges) || edges.length > MAX_EDGES) throw new Error(`Use at most ${MAX_EDGES} directed edges.`)
  for (const edge of edges) {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(v => Number.isInteger(v) && v >= 0 && v < n)) throw new Error('Each edge is [from, to] with node numbers in range.')
  }
  if (!Number.isInteger(source) || source < 0 || source >= n) throw new Error('source is a node number in range.')
  if (!Number.isInteger(destination) || destination < 0 || destination >= n) throw new Error('destination is a node number in range.')
  return { n, edges, source, destination }
}

export function buildTrace({ n, edges, source, destination }) {
  const outgoing = Array.from({ length: n }, () => [])
  edges.forEach(([u, v]) => outgoing[u].push(v))
  const mark = new Array(n).fill(0)
  const path = []
  const frames = []
  const add = (phase, line, py, message, extra = {}) => frames.push({
    phase, activeLine: L(line), pythonLine: P(py), message,
    mark: mark.slice(), path: path.slice(), source, destination, outgoing: outgoing.map(list => list.slice()),
    current: -1, edge: null, verdict: null, ...extra,
  })
  function visit(node) {
    if (mark[node] === 1) {
      add('cycle', 'if (mark[node] === 1)', 'if state[node] == 1', `Node ${node} is already on the path: a cycle can repeat forever.`, { current: node, verdict: false, why: `The function returns here: node ${node} is already in progress on this path, so a walk could repeat forever and never reach a stopping point.` })
      return false
    }
    if (mark[node] === 2) {
      add('known', 'if (mark[node] === 2)', 'if state[node] == 2', `Node ${node} was already proven to reach only the destination.`, { current: node, why: `Node ${node} was settled earlier, so its answer is reused and this branch returns true without exploring its edges again.` })
      return true
    }
    mark[node] = 1
    path.push(node)
    add('enter', 'mark[node] = 1', 'state[node] = 1', `Enter node ${node}.`, { current: node, why: `Node ${node} joins the current path and is marked in progress. A return to it before it finishes would mean a cycle.` })
    let ok
    if (outgoing[node].length === 0) {
      ok = node === destination
      add('sink', 'if (outgoing[node].length === 0)', 'if not graph[node]', ok ? `Node ${node} is the destination and has no way out.` : `Node ${node} is a dead end, not the destination.`, { current: node, verdict: ok, why: `Node ${node} has no outgoing edges. It counts as good only when it is the destination ${destination}.` })
    } else if (node === destination) {
      ok = false
      add('continue', 'else if (node === destination)', 'elif node == destination', `Destination ${node} can keep moving, so some path does not stop here.`, { current: node, verdict: false, why: `Node ${node} is the destination but has outgoing edges, so a walk could move past it and never stop. This branch returns false.` })
    } else {
      ok = true
      for (const next of outgoing[node]) {
        add('edge', 'for (const next of outgoing[node])', 'for nxt in graph[node]', `Follow the edge ${node} → ${next}.`, { current: node, edge: [node, next], why: `Every outgoing edge must lead only to good nodes. We check ${node} → ${next} now and continue only if it returns true.` })
        if (!visit(next)) { add('backtrack', 'if (!visit(next))', 'ok = all(visit(nxt)', `Edge ${node} → ${next} leads to a failing branch, so node ${node} cannot be good. The loop stops checking its other edges and backtracks.`, { current: node, edge: [node, next], verdict: false, why: `The loop breaks here: one failing edge is enough to make node ${node} fail, so its remaining edges are not visited.` }); ok = false; break }
      }
    }
    if (ok) {
      mark[node] = 2
      add('settle', 'if (ok) mark[node] = 2', 'state[node] = 2', `Node ${node} reaches only the destination.`, { current: node, verdict: true, why: `Every edge from ${node} returned true, so the walk backtracks from ${node} and marks it settled for later reuse.` })
    }
    path.pop()
    return ok
  }
  const result = visit(source)
  add('done', 'return visit(source)', 'return visit(source)', result ? 'Every path from the source ends at the destination.' : 'Some path loops, dead-ends, or passes through the destination.', { verdict: result, why: `The search from source ${source} has returned, so the loop over its branches has ended. The answer is ${result}.` })
  return { input: { n, edges, source, destination }, result, frames }
}
