export function parseInput(text) {
  const g = JSON.parse(text)
  const err = 'Enter a DAG as an adjacency list (JSON array of arrays) with 2-10 nodes; edges go to different nodes, no duplicates, and no cycles.'
  if (!Array.isArray(g) || g.length < 2 || g.length > 10) throw new Error(err)
  g.forEach((row, u) => {
    if (!Array.isArray(row) || new Set(row).size !== row.length || !row.every(v => Number.isInteger(v) && v >= 0 && v < g.length && v !== u)) throw new Error(err)
  })
  const state = new Array(g.length).fill(0)
  const dfs = u => { state[u] = 1; for (const v of g[u]) { if (state[v] === 1 || (state[v] === 0 && dfs(v))) return true } state[u] = 2; return false }
  for (let u = 0; u < g.length; u++) if (state[u] === 0 && dfs(u)) throw new Error('The graph has a cycle; it must be a DAG.')
  return g
}
export function buildTrace(graph) {
  const target = graph.length - 1
  const result = []
  const path = [0]
  const tree = []
  const newNode = (u, parentId, choice) => {
    const id = tree.length
    const deadEnd = u !== target && graph[u].length === 0
    tree.push({
      id, parentId, u, depth: parentId == null ? 0 : tree[parentId].depth + 1,
      decision: deadEnd ? 'pruned' : 'chosen',
      pruneReason: deadEnd ? 'dead end: no outgoing edge' : undefined,
      choice, subtitle: `path ${[...path].join(' -> ')}`, children: [],
    })
    if (parentId != null) tree[parentId].children.push(id)
    return id
  }
  const rootId = newNode(0, null, 'start')
  const frames = [{ why: 'Every route begins at node 0, so the search starts there with a path holding only node 0.', phase: 'start', activeLine: 9, pythonLine: 12, path: [0], u: 0, count: 0, activeNodeId: rootId, message: `Start the search at node 0, with a path that holds only node 0. The target is node ${target}.` }]
  const dfs = (u, nodeId) => {
    if (u === target) {
      result.push([...path])
      frames.push({ why: 'The current node is the target, so the path so far is a complete route to save.', phase: 'emit', activeLine: 4, compare: { left: { label: 'Current node', value: u }, right: { label: 'Target', value: target }, op: '=', verdict: 'Reached the target, so save this path.' }, pythonLine: 6, path: [...path], u, count: result.length, activeNodeId: nodeId, message: `Reached node ${target}, so save a copy of the path from ${path.join(' to ')}. A copy is needed because the path keeps changing.` })
      return
    }
    for (const v of graph[u]) {
      path.push(v)
      const childId = newNode(v, nodeId, `-> ${v}`)
      tree[childId].subtitle = `path ${path.join(' -> ')}`
      frames.push({ why: 'Each neighbour extends the path, so the search explores every route from here.', phase: 'push', activeLine: 6, pythonLine: 9, path: [...path], u: v, count: result.length, activeNodeId: childId, message: `Follow the edge from node ${u} to node ${v}, adding node ${v} to the path.` })
      dfs(v, childId)
      path.pop()
      frames.push({ why: 'The branch under this neighbour is done, so remove it and try the next one.', phase: 'pop', activeLine: 8, pythonLine: 11, path: [...path], u, count: result.length, activeNodeId: nodeId, message: `Finished exploring node ${v}, so step back to node ${u} and remove ${v} from the path.` })
    }
  }
  dfs(0, rootId)
  frames.push({ why: 'Every route has been explored, so the saved paths are the answer.', phase: 'done', activeLine: 10, pythonLine: 13, path: [], u: -1, count: result.length, activeNodeId: null, message: `The search is done: ${result.length} path(s) lead from node 0 to node ${target}.` })
  return { input: graph, result, frames, tree }
}
export const code = `set target to the last node, n - 1, and res to an empty list
define dfs(u, path)
  if u equals target then
    add a copy of path to res and return
  for each neighbour v of u
    append v to path
    call dfs(v, path)
    remove the last node from path (backtrack)
call dfs(0, [0])
return res`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def all_paths_source_target(graph):
    target = len(graph) - 1
    res = []
    def dfs(u, path):
        if u == target:
            res.append(path[:])
            return
        for v in graph[u]:
            path.append(v)
            dfs(v, path)
            path.pop()
    dfs(0, [0])
    return res
`
