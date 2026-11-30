// Paint house: a rolling three-colour DP. Each colour's total for a house is its cost plus the
// cheapest total among the other two colours for the previous house.
// Official bounds are NOT verified against a local raw statement (see the report); only shape is enforced.

export const COLOR_NAMES = ['Red', 'Blue', 'Green']

export const phases = [
  { id: 'init', label: 'First house', description: 'The first house has no neighbour, so its totals are its costs.' },
  { id: 'choose', label: 'Choose colour', description: 'For this house and colour, add the cheapest total among the other two colours of the previous house.' },
  { id: 'commit', label: 'Commit row', description: 'All three totals for this house are known; they become the previous row.' },
  { id: 'done', label: 'Complete', description: 'Return the cheapest total for the last house.' },
]

export function parseInput(text) {
  let costs
  try {
    costs = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an array of [red, blue, green] cost rows, for example [[3,1,2],[4,2,5]].')
  }
  if (!Array.isArray(costs)) throw new Error('costs must be an array of rows.')
  costs.forEach((row, index) => {
    if (!Array.isArray(row) || row.length !== 3) throw new Error(`Row ${index} must have exactly three costs.`)
    row.forEach(cost => {
      if (typeof cost !== 'number' || !Number.isFinite(cost)) throw new Error(`Row ${index} has a non-numeric cost.`)
    })
  })
  return costs
}

// For each colour, the two other colours.
const OTHERS = [[1, 2], [0, 2], [0, 1]]

export function buildTrace(costs) {
  const frames = []
  const snap = fields => frames.push({ prev: [], next: [], pick: [], dp: [], row: -1, cost: null, activeColor: -1, result: null, ...fields })

  if (costs.length === 0) {
    snap({ phase: 'done', activeLine: 2, result: 0, why: 'The loop stops here before it starts, because there are no houses to paint. The cost is 0.', message: 'No houses: the cost is 0.' })
    return { input: costs, result: 0, frames }
  }

  let dp = [...costs[0]]
  snap({ phase: 'init', activeLine: 3, row: 0, cost: [...costs[0]], dp: [...dp],
    why: `We do this step and repeat it until the last house is painted. House 1 has no neighbour yet, so its totals are just its costs: [${dp.join(', ')}].`,
    message: `House 1 starts the row with totals [${dp.join(', ')}].` })

  for (let row = 1; row < costs.length; row += 1) {
    const cost = costs[row]
    const prev = [...dp]
    const next = [null, null, null]
    const pick = [null, null, null]
    for (let color = 0; color < 3; color += 1) {
      const [a, b] = OTHERS[color]
      const chosen = prev[a] <= prev[b] ? a : b
      next[color] = cost[color] + prev[chosen]
      pick[color] = chosen
      const other = OTHERS[color]
      snap({ phase: 'choose', activeLine: 5 + color, row, cost: [...cost], prev, next: [...next], pick: [...pick], dp: prev,
        activeColor: color,
        why: `House ${row + 1} cannot repeat the colour of house ${row}, so ${COLOR_NAMES[color]} must take the cheaper of the other two totals from house ${row}.`,
        compare: { left: { label: `${COLOR_NAMES[other[0]]} total`, value: prev[other[0]] }, right: { label: `${COLOR_NAMES[other[1]]} total`, value: prev[other[1]] }, op: prev[a] <= prev[b] ? '<=' : '>', verdict: `${COLOR_NAMES[chosen]} is the cheaper one, so ${COLOR_NAMES[color]} adds ${prev[chosen]}.` },
        message: `House ${row + 1}, ${COLOR_NAMES[color]}: ${cost[color]} + cheapest other colour ${prev[chosen]} (${COLOR_NAMES[chosen]}) = ${next[color]}.` })
    }
    dp = next
    snap({ phase: 'commit', activeLine: 8, row, cost: [...cost], prev, next: [...next], pick: [...pick], dp: [...dp],
      why: `All three colours for house ${row + 1} are known, so they become the previous row for the next house: [${dp.join(', ')}].`,
      message: `House ${row + 1} totals: [${dp.join(', ')}].` })
  }

  const result = Math.min(...dp)
  snap({ phase: 'done', activeLine: 9, row: costs.length - 1, dp: [...dp], result,
    why: `The loop stops here because every house from 1 to ${costs.length} has been processed. The cheapest colour for the last house is the answer, ${result}.`,
    message: `Minimum total for all houses: ${result}.` })
  return { input: costs, result, frames }
}

export const code = [
  'FUNCTION minCost(costs)',
  '  IF costs is empty THEN RETURN 0',
  '  red, blue, green ← costs[0]',
  '  FOR EACH (cost red, cost blue, cost green) IN costs[1..]',
  '    nextRed ← cost red + MIN(blue, green)',
  '    nextBlue ← cost blue + MIN(red, green)',
  '    nextGreen ← cost green + MIN(red, blue)',
  '    red, blue, green ← nextRed, nextBlue, nextGreen',
  '  RETURN MIN(red, blue, green)',
]

export const python = `def min_cost(costs):
    if not costs:
        return 0
    red, blue, green = costs[0]
    for cost_red, cost_blue, cost_green in costs[1:]:
        next_red = cost_red + min(blue, green)
        next_blue = cost_blue + min(red, green)
        next_green = cost_green + min(red, blue)
        red, blue, green = next_red, next_blue, next_green
    return min(red, blue, green)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10 }
