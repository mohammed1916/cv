// Weighted graph: each equation a/b = v gives edges a->b (weight v) and b->a (weight 1/v).
// A query is answered by a depth-first search that multiplies weights along one path.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty adjacency map.' },
  { id: 'build_edge', label: 'Add edge', description: 'a/b = v adds a to b with weight v, and b to a with weight 1/v.' },
  { id: 'query_start', label: 'Query', description: 'Read the next numerator and denominator.' },
  { id: 'query_invalid', label: 'Unknown variable', description: 'A variable missing from the graph makes the answer -1.' },
  { id: 'dfs_start', label: 'Start search', description: 'Search from the numerator with running product 1.' },
  { id: 'dfs_visit', label: 'Visit node', description: 'Mark the node visited and push it on the current path.' },
  { id: 'dfs_skip', label: 'Skip visited', description: 'The neighbour is already visited, so it is not explored again.' },
  { id: 'dfs_edge', label: 'Follow edge', description: 'Descend the edge and multiply the running product by its weight.' },
  { id: 'dfs_back', label: 'Dead end', description: 'No neighbour reaches the denominator, so pop this node and return -1.' },
  { id: 'dfs_end', label: 'Goal reached', description: 'The current node is the denominator, so the running product is the answer.' },
  { id: 'query_end', label: 'Record result', description: 'Store this query result.' },
  { id: 'done', label: 'Return', description: 'Return every query result in order.' },
]

const NAME = /^[a-z0-9]{1,5}$/

// Official constraints: 1 <= equations <= 20, 0 < values <= 20, 1 <= queries <= 20, names of 1-5 lowercase letters or digits.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON with "equations", "values" and "queries".')
  }
  const { equations, values, queries } = parsed ?? {}
  if (!Array.isArray(equations) || !Array.isArray(values) || !Array.isArray(queries)) {
    throw new Error('equations, values and queries must all be arrays.')
  }
  if (equations.length < 1 || equations.length > 20) throw new Error('equations must have between 1 and 20 entries.')
  if (values.length !== equations.length) throw new Error('values must have one number per equation.')
  if (queries.length < 1 || queries.length > 20) throw new Error('queries must have between 1 and 20 entries.')
  const isPair = pair => Array.isArray(pair) && pair.length === 2 && pair.every(name => typeof name === 'string' && NAME.test(name))
  if (!equations.every(isPair)) throw new Error('Each equation must be a pair of names, 1-5 lowercase letters or digits.')
  if (!queries.every(isPair)) throw new Error('Each query must be a pair of names, 1-5 lowercase letters or digits.')
  if (!values.every(v => typeof v === 'number' && v > 0 && v <= 20)) throw new Error('Each value must be a number above 0 and at most 20.')
  return { equations: equations.map(([a, b]) => [a, b]), values: [...values], queries: queries.map(([c, d]) => [c, d]) }
}

const fmt = value => (value === -1 ? '-1' : String(Math.round(value * 1e6) / 1e6))

export function buildTrace(parsed) {
  const { equations, values, queries } = parsed
  const frames = []
  const graph = new Map()
  const results = []
  const snapshotGraph = () => Object.fromEntries([...graph].map(([node, list]) => [node, list.map(([next, w]) => [next, w])]))
  const push = fields => frames.push({
    query: null, stack: [], visited: [], acc: null, edge: null,
    ...fields,
    graph: snapshotGraph(),
    nodes: [...graph.keys()],
    results: [...results],
  })
  const addEdge = (from, to, weight) => {
    if (!graph.has(from)) graph.set(from, [])
    graph.get(from).push([to, weight])
  }

  push({ phase: 'init', activeLine: 2, message: 'Start with an empty graph that has no variables yet.' })
  equations.forEach(([a, b], index) => {
    const value = values[index]
    addEdge(a, b, value)
    addEdge(b, a, 1 / value)
    push({ phase: 'build_edge', activeLine: 4, edge: { from: a, to: b, value }, message: `${a} divided by ${b} equals ${value}. Add an edge from ${a} to ${b} with weight ${value}, and from ${b} to ${a} with weight ${fmt(1 / value)}.` })
  })

  queries.forEach(([num, den], qi) => {
    const query = { index: qi, num, den }
    push({ phase: 'query_start', activeLine: 6, query, message: `Query: what is ${num} divided by ${den}?` })
    if (!graph.has(num) || !graph.has(den)) {
      results.push(-1)
      const missing = graph.has(num) ? den : num
      push({ phase: 'query_invalid', activeLine: 7, query, message: `${missing} is not in the graph, so the answer is -1.` })
      return
    }
    push({ phase: 'dfs_start', activeLine: 8, query, acc: 1, message: `Search from ${num} toward ${den} with product 1.` })

    const stack = []
    const visited = new Set()
    const dfs = (node, acc) => {
      if (node === den) {
        push({ phase: 'dfs_end', activeLine: 11, query, stack: [...stack, node], visited: [...visited], acc,
          why: 'The search has reached the denominator, so the product along this path is the answer.',
          compare: { left: { label: 'Current node', value: node }, right: { label: 'Denominator', value: den }, op: '=', verdict: 'Same variable, so this path ends here.' }, message: `Reached ${den} with product ${fmt(acc)}.` })
        return acc
      }
      stack.push(node)
      visited.add(node)
      push({ phase: 'dfs_visit', activeLine: 12, query, stack: [...stack], visited: [...visited], acc, why: 'Marking the variable visited stops the search from looping back through it.', message: `Visit ${node}. The running product so far is ${fmt(acc)}.` })
      for (const [next, weight] of graph.get(node)) {
        if (visited.has(next)) {
          push({ phase: 'dfs_skip', activeLine: 14, query, stack: [...stack], visited: [...visited], acc, edge: { from: node, to: next, value: weight },
            why: 'A visited variable was already explored, so checking it again cannot add a new path.', message: `${next} is already visited, so skip it.` })
          continue
        }
        push({ phase: 'dfs_edge', activeLine: 15, query, stack: [...stack], visited: [...visited], acc: acc * weight, edge: { from: node, to: next, value: weight }, why: 'Multiplying by this edge weight converts the running ratio into the next variable unit.', message: `Follow the edge from ${node} to ${next}, with weight ${fmt(weight)}. The product becomes ${fmt(acc * weight)}.` })
        const found = dfs(next, acc * weight)
        if (found > 0) return found
      }
      stack.pop()
      push({ phase: 'dfs_back', activeLine: 17, query, stack: [...stack], visited: [...visited], acc, why: 'Every neighbour was tried without reaching the denominator, so this branch has no answer.', message: `No neighbour of ${node} reaches ${den}, so return -1.` })
      return -1
    }

    const answer = dfs(num, 1)
    results.push(answer)
    push({ phase: 'query_end', activeLine: 8, query, acc: answer, visited: [...visited], message: `${num} divided by ${den} gives ${fmt(answer)}. Store this result.` })
  })

  push({ phase: 'done', activeLine: 9, message: `All queries answered: [${results.map(fmt).join(', ')}].` })
  return { input: parsed, result: [...results], frames }
}

export const code = [
  'FUNCTION calcEquation(equations, values, queries)',
  '  graph ← empty map from name to list of (neighbour, ratio)',
  '  FOR EACH ((a, b), v) IN zip(equations, values)',
  '    ADD (b, v) TO graph[a]; ADD (a, 1 / v) TO graph[b]',
  '  results ← empty list',
  '  FOR EACH (num, den) IN queries',
  '    IF num or den is not in graph THEN APPEND -1 TO results',
  '    ELSE APPEND dfs(num, den, 1.0, empty visited set) TO results',
  '  RETURN results',
  'FUNCTION dfs(node, goal, acc, visited)',
  '    IF node = goal THEN RETURN acc',
  '    ADD node TO visited',
  '    FOR EACH (next, w) IN graph[node]',
  '      IF next IN visited THEN CONTINUE',
  '      found ← dfs(next, goal, acc × w, visited)',
  '      IF found > 0 THEN RETURN found',
  '    RETURN -1',
]

export const python = `from collections import defaultdict


def calc_equation(equations, values, queries):
    graph = defaultdict(list)
    for (a, b), v in zip(equations, values):
        graph[a].append((b, v))
        graph[b].append((a, 1 / v))

    def dfs(node, goal, acc, visited):
        if node == goal:
            return acc
        visited.add(node)
        for nxt, w in graph[node]:
            if nxt in visited:
                continue
            found = dfs(nxt, goal, acc * w, visited)
            if found > 0:
                return found
        return -1.0

    results = []
    for num, den in queries:
        if num not in graph or den not in graph:
            results.append(-1.0)
        else:
            results.append(dfs(num, den, 1.0, set()))
    return results`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 4, 2: 5, 3: 6, 4: 7, 5: 22, 6: 23, 7: 24, 8: 27, 9: 28, 10: 10, 11: 11, 12: 13, 13: 14, 14: 15, 15: 17, 16: 18, 17: 20 }
