// Nested list weight sum: a DFS carries the current depth. Integers contribute value x depth, and
// entering a nested list adds one to the depth of everything inside it.

// Visual limits (not solver limits): the workspace accepts at most this many elements (integers and lists
// together) and this nesting depth. Official bounds were not verified against a local source.
export const VISUAL_ELEMENTS = 30
export const VISUAL_DEPTH = 6

export const phases = [
  { id: 'init', label: 'Start', description: 'Call dfs on the outer list with depth 1.' },
  { id: 'visit', label: 'Visit element', description: 'Look at the next element of the current list.' },
  { id: 'update', label: 'Add integer', description: 'An integer adds value × depth to the running total.' },
  { id: 'recurse', label: 'Enter list', description: 'A nested list is searched with depth one greater.' },
  { id: 'done', label: 'Complete', description: 'Every element has been visited, so the total is final.' },
]

function measure(value, depth, stats) {
  stats.depth = Math.max(stats.depth, depth)
  if (typeof value === 'number') {
    if (!Number.isInteger(value)) throw new Error('Every integer must be a whole number.')
    stats.count += 1
    return
  }
  if (!Array.isArray(value)) throw new Error('Each element must be an integer or a list.')
  stats.count += 1
  for (const item of value) measure(item, depth + 1, stats)
}

// Accepts a JSON nested list of integers, e.g. [[1,1],2,[1,1]].
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch (error) {
    throw new Error(`Input must be a JSON list: ${error.message}`)
  }
  if (!Array.isArray(value)) throw new Error('Input must be a JSON list of integers and lists.')
  const stats = { count: 0, depth: 0 }
  for (const item of value) measure(item, 1, stats)
  if (stats.count > VISUAL_ELEMENTS) throw new Error(`Visual limit: at most ${VISUAL_ELEMENTS} elements in this view.`)
  if (stats.depth > VISUAL_DEPTH) throw new Error(`Visual limit: nesting depth at most ${VISUAL_DEPTH} in this view.`)
  return value
}

// Tree of the input with stable ids (the path of indices, such as "2.0"). The scene and frames share these.
export function buildNodes(list, prefix = '', depth = 1) {
  return list.map((item, index) => {
    const id = prefix === '' ? `${index}` : `${prefix}.${index}`
    if (Array.isArray(item)) return { id, type: 'list', depth, children: buildNodes(item, id, depth + 1) }
    return { id, type: 'int', depth, value: item }
  })
}

// Solver logic, not limited by the visual range.
export function depthSum(nestedList) {
  const dfs = (items, depth) => {
    let total = 0
    for (const item of items) {
      if (typeof item === 'number') total += item * depth
      else total += dfs(item, depth + 1)
    }
    return total
  }
  return dfs(nestedList, 1)
}

export function buildTrace(nestedList) {
  const frames = []
  const contributions = {}
  let total = 0
  const push = fields => frames.push({ total, contributions: { ...contributions }, nodeId: null, depth: 1, value: null, contribution: null, ...fields })

  push({ phase: 'init', activeLine: 10, why: 'Each integer is multiplied by how many lists enclose it, so the outer list has depth 1 and every nested list adds one.', message: 'Start: call dfs(nestedList, depth = 1).' })

  const dfs = (items, depth, prefix) => {
    items.forEach((item, index) => {
      const id = prefix === '' ? `${index}` : `${prefix}.${index}`
      if (typeof item === 'number') {
        push({ phase: 'visit', nodeId: id, depth, value: item, activeLine: 5, why: `Element ${item} sits at depth ${depth}, so its weight will be ${item} times ${depth}.`,
          message: `Depth ${depth}: element ${item} is an integer.` })
        const contribution = item * depth
        total += contribution
        contributions[id] = { depth, value: item, contribution }
        push({ phase: 'update', nodeId: id, depth, value: item, contribution, activeLine: 6, why: `Adding ${contribution} to the running total. Each integer is counted once, with its own depth.`,
          message: `Add ${item} × ${depth} = ${contribution}. Running total = ${total}.` })
      } else {
        push({ phase: 'visit', nodeId: id, depth, value: null, activeLine: 5, why: `Element ${id} is a list, not a number, so it has no weight of its own. Its numbers are counted inside it.`,
          message: `Depth ${depth}: element is a list, not an integer.` })
        push({ phase: 'recurse', nodeId: id, depth: depth + 1, value: null, activeLine: 8, why: `The list's numbers are one level deeper than this list, so the depth goes from ${depth} to ${depth + 1}.`,
          message: `Enter the list. Depth becomes ${depth + 1}.` })
        dfs(item, depth + 1, id)
      }
    })
  }

  dfs(nestedList, 1, '')
  push({ phase: 'done', nodeId: null, depth: 1, activeLine: 10, why: `The loop stops here because every element has been visited. The weighted depth sum is ${total}.`, message: `Done. Weighted depth sum = ${total}.` })
  return { input: nestedList, result: total, frames }
}

export const code = [
  'FUNCTION depthSum(nestedList)',
  '  FUNCTION dfs(items, depth)',
  '    total ← 0',
  '    FOR EACH item IN items',
  '      IF item is an integer THEN',
  '        total ← total + item × depth',
  '      ELSE',
  '        total ← total + dfs(item, depth + 1)',
  '    RETURN total',
  '  RETURN dfs(nestedList, 1)',
]

export const python = `def depth_sum(nested_list):
    def dfs(items, depth):
        total = 0
        for item in items:
            if isinstance(item, int):
                total += item * depth
            else:
                total += dfs(item, depth + 1)
        return total
    return dfs(nested_list, 1)`

// Pseudocode line -> Python line (the lines correspond one to one).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 }
