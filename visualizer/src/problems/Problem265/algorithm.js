// Paint House II: dynamic programming over houses. Each color's new cost adds the cheapest
// previous color that differs from it, so only the two smallest previous values are needed.
export const phases = [
  { id: 'init', label: 'Start', description: 'Copy the first house costs into dp.' },
  { id: 'pick', label: 'Find two cheapest', description: 'Locate the cheapest previous color and the runner-up.' },
  { id: 'combine', label: 'Combine', description: 'Each color adds its cost to the cheapest previous color that is not itself.' },
  { id: 'advance', label: 'Advance', description: 'The new row replaces dp before the next house.' },
  { id: 'done', label: 'Complete', description: 'Return the smallest value in dp.' },
]

// Input: a JSON array of houses, each an array of integer costs (one per color).
// Visual/validation limits: at least two colors when there is more than one house (unverified
// against the official statement; see the problem's reference notes).
export function parseInput(text) {
  let costs
  try {
    costs = JSON.parse(String(text ?? '').trim() || '[]')
  } catch {
    throw new Error('Enter costs as a JSON array of rows, for example [[1,2],[3,4]].')
  }
  if (!Array.isArray(costs) || !costs.every(row => Array.isArray(row) && row.every(Number.isInteger))) {
    throw new Error('Each house must be an array of integer costs.')
  }
  if (costs.length > 0) {
    const colors = costs[0].length
    if (!costs.every(row => row.length === colors)) throw new Error('Every house must list the same number of colors.')
    if (colors < 1) throw new Error('Each house needs at least one color.')
    if (costs.length > 1 && colors < 2) throw new Error('With more than one house, each house needs at least two colors.')
  }
  return costs
}

export function buildTrace(costs) {
  const frames = []
  const snap = (fields) => ({
    first: null, second: null, next: null, result: null, house: -1,
    ...fields,
    dp: fields.dp ? [...fields.dp] : [],
    next: fields.next ? [...fields.next] : null,
  })

  if (costs.length === 0) {
    frames.push(snap({ phase: 'init', activeLine: 2, message: 'No houses: there is nothing to paint, so the cost is 0.' }))
    frames.push(snap({ phase: 'done', activeLine: 2, result: 0, message: 'Return 0.' }))
    return { input: costs, result: 0, frames }
  }

  let dp = [...costs[0]]
  frames.push(snap({ phase: 'init', activeLine: 3, house: 0, dp, message: `Start with house 0 costs [${dp.join(', ')}].` }))

  for (let house = 1; house < costs.length; house += 1) {
    const order = dp.map((value, color) => ({ value, color })).sort((a, b) => a.value - b.value || a.color - b.color)
    const first = order[0].color
    const second = order[1]?.color ?? null
    const min1 = order[0].value
    const min2 = order[1]?.value ?? min1
    frames.push(snap({ phase: 'pick', activeLine: 5, house, dp, first, second,
      message: `House ${house}: cheapest previous color is ${first} (${min1}), runner-up ${second} (${min2}).` }))
    const next = costs[house].map((cost, color) => cost + (color === first ? min2 : min1))
    frames.push(snap({ phase: 'combine', activeLine: 7, house, dp, first, second, next,
      message: `House ${house}: color ${first} uses ${min2}, every other color uses ${min1}.` }))
    dp = next
    frames.push(snap({ phase: 'advance', activeLine: 8, house, dp,
      message: `dp now holds the best cost ending each color at house ${house}.` }))
  }

  const result = Math.min(...dp)
  frames.push(snap({ phase: 'done', activeLine: 9, house: costs.length - 1, dp, result,
    message: `Minimum total painting cost is ${result}.` }))
  return { input: costs, result, frames }
}

export const code = [
  'FUNCTION minCostII(costs)',
  '  IF costs is empty THEN RETURN 0',
  '  dp ← costs[0]',
  '  FOR EACH house AFTER the first',
  '    first ← index of the cheapest value in dp; second ← index of the next cheapest',
  '    min1 ← dp[first]; min2 ← dp[second]',
  '    FOR EACH color c: next[c] ← house[c] + (min2 if c = first else min1)',
  '    dp ← next',
  '  RETURN min(dp)',
]

export const python = `def min_cost_ii(costs):
    if not costs:
        return 0
    dp = costs[0][:]
    for house in costs[1:]:
        first, second = sorted(range(len(dp)), key=lambda c: dp[c])[:2]
        min1, min2 = dp[first], dp[second]
        dp = [cost + (min2 if color == first else min1) for color, cost in enumerate(house)]
    return min(dp)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 8, 9: 9 }
