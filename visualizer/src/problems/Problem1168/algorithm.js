export const phases = [
  { id: 'setup', label: 'Setup', description: 'Read the well costs and the pipe list.' },
  { id: 'build', label: 'Edges', description: 'Add a virtual source with one edge per house well, plus every pipe.' },
  { id: 'sort', label: 'Sort', description: 'Order all candidate edges from cheapest to most expensive.' },
  { id: 'union', label: 'Connect', description: 'Keep an edge only when it joins two groups that are not yet connected.' },
  { id: 'done', label: 'Result', description: 'Report the total cost of the chosen wells and pipes.' },
]

export const code = `function minCostToSupplyWater(n, wells, pipes) {
  const edges = [...wells.map((cost, i) => [0, i + 1, cost]), ...pipes]
  edges.sort((x, y) => x[2] - y[2])
  const parent = Array.from({ length: n + 1 }, (_, i) => i)
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }
  let total = 0
  for (const [u, v, cost] of edges) {
    if (find(u) !== find(v)) { parent[find(u)] = find(v); total += cost }
  }
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const PYTHON_LINES = [
  'def minCostToSupplyWater(n, wells, pipes):',
  '    edges = [(cost, 0, house) for house, cost in enumerate(wells, start=1)]',
  '    edges += [(cost, a, b) for a, b, cost in pipes]',
  '    edges.sort()',
  '    parent = list(range(n + 1))',
  '    total = 0',
  '    def find(x):',
  '        while parent[x] != x:',
  '            x = parent[x]',
  '        return x',
  '    for cost, u, v in edges:',
  '        ru, rv = find(u), find(v)',
  '        if ru != rv:',
  '            parent[ru] = rv',
  '            total += cost',
  '    return total',
]

const py = text => PYTHON_LINES.findIndex(line => line.includes(text)) + 1

export const python = PYTHON_LINES.join('\n')

const HOUSE_LIMIT = 20
const PIPE_LIMIT = 40
const COST_LIMIT = 1000

export function parseInput(text) {
  let obj
  try {
    obj = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Input must be JSON such as {"wells":[5,4,6],"pipes":[[1,2,1],[2,3,2]]}')
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('Input must be a JSON object with wells and pipes keys')
  const { wells, pipes } = obj
  if (!Array.isArray(wells) || wells.length < 1 || wells.length > HOUSE_LIMIT) {
    throw new Error(`wells must be an array of 1-${HOUSE_LIMIT} costs, one per house`)
  }
  wells.forEach((cost, index) => {
    if (!Number.isInteger(cost) || cost < 1 || cost > COST_LIMIT) throw new Error(`wells[${index}] must be an integer from 1 to ${COST_LIMIT}`)
  })
  if (!Array.isArray(pipes) || pipes.length > PIPE_LIMIT) throw new Error(`pipes must be an array of up to ${PIPE_LIMIT} [house, house, cost] triples`)
  pipes.forEach((pipe, index) => {
    if (!Array.isArray(pipe) || pipe.length !== 3) throw new Error(`pipes[${index}] must be [house, house, cost]`)
    const [a, b, cost] = pipe
    if (![a, b].every(h => Number.isInteger(h) && h >= 1 && h <= wells.length) || a === b) {
      throw new Error(`pipes[${index}] must join two different houses from 1 to ${wells.length}`)
    }
    if (!Number.isInteger(cost) || cost < 1 || cost > COST_LIMIT) throw new Error(`pipes[${index}] cost must be an integer from 1 to ${COST_LIMIT}`)
  })
  return { wells: [...wells], pipes: pipes.map(pipe => [...pipe]) }
}

// Code line (JavaScript) and Python line for each kind of step.
const JS = { setup: 1, build: 2, sort: 3, groups: 4, total: 6, consider: 6, decide: 7, done: 9 }
const PY = { setup: py('def minCost'), build: py('edges = [(cost, 0'), sort: py('edges.sort'), groups: py('parent = list'), total: py('total = 0'), consider: py('for cost, u, v'), decide: py('ru, rv = find'), take: py('total += cost'), done: py('return total') }

export function buildTrace(text) {
  const { wells, pipes } = parseInput(text)
  const n = wells.length
  const frames = []

  // Node 0 is the virtual water source; houses are numbered 1..n.
  const raw = [
    ...wells.map((cost, i) => ({ u: 0, v: i + 1, cost, kind: 'well' })),
    ...pipes.map(([a, b, cost]) => ({ u: a, v: b, cost, kind: 'pipe' })),
  ]
  const order = raw.map((_, index) => index)
  const parent = Array.from({ length: n + 1 }, (_, i) => i)
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }
  const groups = () => Array.from({ length: n + 1 }, (_, i) => find(i))

  let total = 0
  let sorted = []
  let states = []
  let current = -1
  const snap = (phase, activeLine, pythonLine, message, extra = {}) => {
    const { why = '', compare = null, ...fields } = extra
    frames.push({
      phase, activeLine, pythonLine, message, why, compare,
      snapshot: { edges: sorted, states: [...states], current, total, groups: groups(), ...fields },
    })
  }

  snap('setup', JS.setup, PY.setup, `There are ${n} houses and ${pipes.length} pipes. Node 0 stands for the water source.`, { why: `We do this step and repeat it until every house is connected to the source. Here there are ${n} houses and ${pipes.length} pipes, with node 0 as the source.` })
  snap('build', JS.build, PY.build, `Each house can get a well from the source. That gives ${n} source edges, plus ${pipes.length} pipes.`, { why: `A well is treated as an edge from the source to a house, so the wells and pipes can be compared with one rule. That makes ${n} well edges plus ${pipes.length} pipe edges.` })
  sorted = order.map(index => ({ ...raw[index], id: index }))
  sorted.sort((x, y) => x.cost - y.cost || x.id - y.id)
  states = sorted.map(() => 'pending')
  snap('sort', JS.sort, PY.sort, `Sorted ${sorted.length} candidate edges by cost. Ties keep their listed order.`, { why: `Checking the cheapest edges first gives the lowest total. The ${sorted.length} candidate edges are now in cost order.` })
  snap('sort', JS.groups, PY.groups, 'Every house and the source starts in its own group.', { why: 'Each house starts alone in its own group, so no edge has been kept yet.' })
  snap('sort', JS.total, PY.total, 'The total cost starts at 0.', { why: 'The total cost starts at 0 and grows only when an edge is kept.' })

  for (let k = 0; k < sorted.length; k++) {
    const edge = sorted[k]
    current = k
    const label = edge.kind === 'well' ? `well at house ${edge.v}` : `pipe ${edge.u}-${edge.v}`
    snap('union', JS.consider, PY.consider, `Consider the ${label} with cost ${edge.cost}.`, { why: `The loop continues with edge ${k + 1} of ${sorted.length}, the ${label} costing ${edge.cost}. Its two ends are checked next.` })
    const ru = find(edge.u)
    const rv = find(edge.v)
    const compare = { left: { label: 'Group of one end', value: ru }, right: { label: 'Group of other end', value: rv }, op: ru !== rv ? '!=' : '==', verdict: ru !== rv ? 'Different groups, so the edge joins them.' : 'Same group, so the edge would make a cycle.' }
    if (ru !== rv) {
      parent[ru] = rv
      total += edge.cost
      states[k] = 'taken'
      snap('union', JS.decide, PY.take, `The two groups differ, so take ${label}. Total ${total}.`, { compare, why: `The two ends are in groups ${ru} and ${rv}, which differ. Keeping the ${label} connects them for ${edge.cost}, so the total becomes ${total}.` })
    } else {
      states[k] = 'skipped'
      snap('union', JS.decide, PY.decide, `Both ends are already connected, so skip ${label}.`, { compare, why: `Both ends are already in group ${ru}. Keeping the ${label} would add a cycle, so it is skipped.` })
    }
  }
  current = -1
  snap('done', JS.done, PY.done, `Every house is supplied. The total cost is ${total}.`, { total, why: `The loop stops here because all ${sorted.length} candidate edges have been considered. Every house is now connected to the source for a total of ${total}.` })
  return { input: { wells, pipes }, result: total, frames }
}
