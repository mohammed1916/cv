// Nested list weight sum II. An integer at depth d (outermost list = depth 1) has weight
// maxDepth - d + 1, where maxDepth is the deepest depth at which any integer occurs.
// Empty lists do not add depth, because only integers determine maxDepth.
// Two passes: the first finds maxDepth, the second sums the weighted integers.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the nested list and set the maximum integer depth to 0.' },
  { id: 'depth', label: 'Find max depth', description: 'Walk every item. An integer records its depth. A list descends one level deeper.' },
  { id: 'depth-done', label: 'Depth known', description: 'The first pass is finished, so maxDepth is fixed for every weight.' },
  { id: 'weigh', label: 'Weighted sum', description: 'Each integer adds value × (maxDepth - depth + 1). A list descends one level deeper.' },
  { id: 'done', label: 'Complete', description: 'Return the weighted total.' },
]

// Input is JSON: a nested array whose leaves are integers. Domain rule used here: every element
// is an integer or an array. Official bounds are not verified; no extra limit is imposed.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array, such as [1,[2,[3]]].')
  }
  if (!Array.isArray(data)) throw new Error('The nested list must be a JSON array.')
  const check = items => items.forEach(item => {
    if (Array.isArray(item)) check(item)
    else if (!Number.isInteger(item)) throw new Error('Every non-list element must be an integer.')
  })
  check(data)
  return data
}

const isInt = item => !Array.isArray(item)
const keyOf = path => path.join('.')

export function buildTrace(nestedList) {
  const frames = []
  const contributions = []
  let maxDepth = 0
  let total = 0
  const seen = []
  const snap = fields => frames.push({
    maxDepth, total,
    current: null, seen: [...seen],
    contributions: contributions.map(item => ({ ...item })),
    ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it for every item, going one level deeper for each nested list, until the whole list is walked twice. First we find the deepest integer depth, then we weigh each integer. The outermost list is depth 1 and maxDepth starts at 0.', message: 'Start: maxDepth = 0. Outermost list is depth 1.' })

  function findDepth(items, depth, path) {
    items.forEach((item, index) => {
      const here = [...path, index]
      if (isInt(item)) {
        const prevMax = maxDepth
        maxDepth = Math.max(maxDepth, depth)
        seen.push(keyOf(here))
        snap({ phase: 'depth', activeLine: 5, current: { path: keyOf(here), depth, value: item },
          why: `The integer ${item} sits at depth ${depth}. The deepest integer depth so far is compared with ${depth}, and the larger one is kept.`,
          compare: { left: { label: 'Depth of this integer', value: depth }, right: { label: 'Max depth before', value: prevMax }, op: depth > prevMax ? '>' : '<=', verdict: depth > prevMax ? 'Deeper, so maxDepth moves down to this depth.' : 'Not deeper, so maxDepth stays.' },
          message: `Integer ${item} at depth ${depth}: maxDepth = max(maxDepth, ${depth}) = ${maxDepth}.` })
      } else {
        seen.push(keyOf(here))
        snap({ phase: 'depth', activeLine: 6, current: { path: keyOf(here), depth, value: null },
          why: `This item is a list inside depth ${depth}, so its items sit one level deeper, at depth ${depth + 1}. We search inside it before moving on.`,
          message: `Nested list at depth ${depth}: descend to depth ${depth + 1}.` })
        findDepth(item, depth + 1, here)
      }
    })
  }
  findDepth(nestedList, 1, [])
  seen.length = 0
  snap({ phase: 'depth-done', activeLine: 7, why: `The first pass stops here because every item has been visited. maxDepth is ${maxDepth}, so every integer weight uses this depth.`, message: `maxDepth = ${maxDepth}. Every integer weight is now fixed.` })

  function sumWeights(items, depth, path) {
    items.forEach((item, index) => {
      const here = [...path, index]
      if (isInt(item)) {
        const weight = maxDepth - depth + 1
        const subtotal = item * weight
        total += subtotal
        seen.push(keyOf(here))
        contributions.push({ path: keyOf(here), value: item, depth, weight, subtotal })
        snap({ phase: 'weigh', activeLine: 11, current: { path: keyOf(here), depth, value: item },
          why: `The integer ${item} is at depth ${depth}, so its weight counts up from the deepest level: ${maxDepth} - ${depth} + 1 = ${weight}. Its contribution is ${item} × ${weight} = ${subtotal}.`,
          message: `${item} at depth ${depth}: weight ${maxDepth} - ${depth} + 1 = ${weight}, contribution ${subtotal}. Total ${total}.` })
      } else {
        seen.push(keyOf(here))
        snap({ phase: 'weigh', activeLine: 12, current: { path: keyOf(here), depth, value: null },
          why: `This list is at depth ${depth}, so its items are weighted from depth ${depth + 1}. We walk inside it before adding anything here.`,
          message: `Nested list at depth ${depth}: descend to depth ${depth + 1}.` })
        sumWeights(item, depth + 1, here)
      }
    })
  }
  sumWeights(nestedList, 1, [])
  snap({ phase: 'done', activeLine: 14, current: null, why: `The second pass stops here because every item has been weighted. The total of all contributions is ${total}.`, message: `Done. Weighted total ${total}.` })
  return { input: nestedList, result: total, frames }
}

export const code = [
  'FUNCTION depthSumInverse(nestedList)',
  '  maxDepth ← 0',
  '  FUNCTION findDepth(items, depth)',
  '    FOR EACH item IN items',
  '      IF item is an integer THEN maxDepth ← max(maxDepth, depth)',
  '      ELSE findDepth(item, depth + 1)',
  '  findDepth(nestedList, 1)',
  '  total ← 0',
  '  FUNCTION sumWeights(items, depth)',
  '    FOR EACH item IN items',
  '      IF item is an integer THEN total ← total + item × (maxDepth - depth + 1)',
  '      ELSE sumWeights(item, depth + 1)',
  '  sumWeights(nestedList, 1)',
  '  RETURN total',
]

export const python = `def depthSumInverse(nestedList):
    max_depth = 0
    def find_depth(items, depth):
        nonlocal max_depth
        for item in items:
            if isinstance(item, int):
                max_depth = max(max_depth, depth)
            else:
                find_depth(item, depth + 1)
    find_depth(nestedList, 1)
    total = 0
    def sum_weights(items, depth):
        nonlocal total
        for item in items:
            if isinstance(item, int):
                total += item * (max_depth - depth + 1)
            else:
                sum_weights(item, depth + 1)
    sum_weights(nestedList, 1)
    return total`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 9, 7: 10, 8: 11, 9: 12, 10: 14, 11: 15, 12: 18, 13: 19, 14: 20 }
