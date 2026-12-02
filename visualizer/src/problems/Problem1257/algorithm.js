export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with regions, region1 and region2.')
  const { regions, region1, region2 } = input
  if (!Array.isArray(regions) || regions.length < 1 || regions.length > 8) throw new Error('regions lists 1 to 8 rows.')
  const parent = new Map()
  const names = new Set()
  for (const row of regions) {
    if (!Array.isArray(row) || row.length < 2 || !row.every(n => typeof n === 'string' && n.length > 0)) throw new Error('Each row is a parent region followed by at least one child region name.')
    for (const name of row) names.add(name)
    for (const child of row.slice(1)) {
      if (parent.has(child)) throw new Error(`${child} is listed as a child twice.`)
      parent.set(child, row[0])
    }
  }
  const roots = [...names].filter(n => !parent.has(n))
  if (roots.length !== 1) throw new Error('Exactly one region has no parent.')
  if (names.size > 14) throw new Error('The visualization shows at most 14 region names.')
  if (!names.has(region1) || !names.has(region2)) throw new Error('region1 and region2 must appear in regions.')
  return { regions, region1, region2 }
}

export function buildTrace({ regions, region1, region2 }) {
  const parent = new Map()
  for (const row of regions) for (const child of row.slice(1)) parent.set(child, row[0])
  const frames = []
  const marked = []
  frames.push({ pythonLine: 2, phase: 'start', activeLine: L('record the parent'), node: null, marked: [], answer: null, message: `Each child points to the region whose row lists it; ${parent.size} links recorded.`, why: 'The climb can only go upward through parent links, so every link has to be recorded before any region is marked.', compare: null })
  let node = region1
  for (;;) {
    marked.push(node)
    const top = !parent.has(node)
    frames.push({ pythonLine: 9, phase: 'mark', activeLine: L('mark region1'), node, marked: marked.slice(), answer: null, message: top ? `${node} has no parent, so the chain above region1 is complete.` : `Mark ${node}, then climb to ${parent.get(node)}.`,
      why: 'Region1 and every region above it form the full set of regions that contain region1, so each one is recorded.',
      compare: { left: { label: 'Has parent', value: top ? 0 : 1 }, right: { label: 'Parent needed to climb', value: 1 }, op: '=', verdict: top ? 'No parent, so the chain stops here.' : 'It has a parent, so the chain continues.' } })
    if (top) break
    node = parent.get(node)
  }
  node = region2
  frames.push({ pythonLine: 13, phase: 'second', activeLine: L('let current be'), node, marked: marked.slice(), answer: null, message: `Start from ${region2} and climb until it reaches a marked region.`, why: 'Region2 is the other side of the search. The first region on its climb that is marked is the lowest one that contains both.', compare: null })
  while (!marked.includes(node)) {
    frames.push({ pythonLine: 14, phase: 'check', activeLine: L('while current is not marked'), node, marked: marked.slice(), answer: null, message: `${node} is not on the chain of ${region1}; keep climbing.`,
      why: 'A region that is not marked does not contain region1, so it cannot be the answer and the climb has to go higher.',
      compare: { left: { label: 'Is marked', value: 0 }, right: { label: 'Marked needed', value: 1 }, op: '=', verdict: 'Not marked, so the climb continues.' } })
    node = parent.get(node)
    frames.push({ pythonLine: 15, phase: 'climb', activeLine: L('move current'), node, marked: marked.slice(), answer: null, message: `Move up to ${node}.`, why: 'Moving to the parent is the only way to reach a larger region that might contain region1.', compare: null })
  }
  frames.push({ pythonLine: 14, phase: 'found', activeLine: L('while current is not marked'), node, marked: marked.slice(), answer: node, message: `${node} is marked, so it contains both regions.`, why: 'A marked region is on the chain above region1, and the climb from region2 reached it, so it contains both regions.', compare: { left: { label: 'Is marked', value: 1 }, right: { label: 'Marked needed', value: 1 }, op: '=', verdict: 'Marked, so this is the smallest shared region.' } })
  frames.push({ pythonLine: 16, phase: 'done', activeLine: L('return current'), node, marked: marked.slice(), answer: node, message: `The smallest common region is ${node}.`, why: 'The first marked region met on the climb is the lowest common ancestor, so it is the smallest region containing both.', compare: null })
  return { input: { regions, region1, region2 }, result: node, frames }
}

export const code = `smallest common region of region1 and region2 in regions
  record the parent of each child from its row
  mark region1 and every region above it
  let current be region2
  while current is not marked
    move current to its parent
  return current`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def smallest_common_region(regions, region1, region2):
    parent = {}
    for row in regions:
        for child in row[1:]:
            parent[child] = row[0]
    seen = set()
    node = region1
    while True:
        seen.add(node)
        if node not in parent:
            break
        node = parent[node]
    node = region2
    while node not in seen:
        node = parent[node]
    return node
`
