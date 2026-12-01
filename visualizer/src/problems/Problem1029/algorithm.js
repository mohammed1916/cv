export const phases = [
  { id: 'split', label: 'Measure', description: 'Each person has two costs. Their difference shows how much more they cost in city B than in city A.' },
  { id: 'sort', label: 'Sort', description: 'Order people by that difference, so the people most favoured by city A come first.' },
  { id: 'assign', label: 'Assign', description: 'The first half goes to city A and the rest to city B, each at its own cost.' },
  { id: 'done', label: 'Total', description: 'The running total is the minimum possible cost.' },
]

export function parseInput(text) {
  const people = JSON.parse(text)
  if (!Array.isArray(people) || people.length < 2 || people.length > 40 || people.length % 2 !== 0) throw new Error('Enter an even number (2–40) of [costA, costB] pairs.')
  if (people.some(p => !Array.isArray(p) || p.length !== 2 || p.some(v => !Number.isInteger(v) || v < 1 || v > 1000))) throw new Error('Each pair needs two integer costs from 1 to 1000.')
  return people
}

export function buildTrace(people) {
  const n = people.length / 2
  const frames = []
  const ordered = people.map(([a, b], index) => ({ index, a, b, diff: a - b }))
  frames.push({ phase: 'split', activeLine: 2, pythonLine: P('n = len'), message: `${people.length} people, so each city receives ${n}. Every difference is A minus B.`, snapshot: { ordered: [], k: -1, n, total: 0 },
    why: `We sort the people by their difference and repeat the assignment until all ${people.length} are placed. Half of them, ${n}, go to city A and the rest go to city B. Each difference is cost A minus cost B, which is how much more the person costs in city B than in city A.` })
  ordered.sort((x, y) => x.diff - y.diff || x.index - y.index)
  frames.push({ phase: 'sort', activeLine: 3, pythonLine: P('ordered = sorted'), message: 'Sorted by difference: the smallest values are the people who are cheapest to send to A.', snapshot: { ordered: ordered.map(p => ({ ...p, city: null })), k: -1, n, total: 0 },
    why: `Sending a person to city A instead of B changes the cost by their difference. Sorting by difference puts the people who are cheapest in A first, so the first ${n} places are the best candidates for city A.` })
  let total = 0
  const assigned = []
  for (let k = 0; k < people.length; k++) {
    const toA = k < n
    const cost = toA ? ordered[k].a : ordered[k].b
    total += cost
    assigned.push({ ...ordered[k], city: toA ? 'A' : 'B' })
    frames.push({
      phase: 'assign', activeLine: 6, pythonLine: P('total += '),
      message: `Person ${ordered[k].index + 1} (difference ${ordered[k].diff}) goes to city ${toA ? 'A' : 'B'} for ${cost}. Running total ${total}.`,
      snapshot: { ordered: ordered.map((p, idx) => ({ ...p, city: idx < assigned.length ? assigned[idx].city : null })), k, n, total },
      why: toA
        ? `Position ${k + 1} is among the first ${n} places, so this person goes to city A at cost ${cost}. The first ${n} positions are city A's share.`
        : `Position ${k + 1} is past the first ${n} places, so this person goes to city B at cost ${cost}. City A is already full with ${n} people.`,
      compare: { left: { label: 'Position', value: k }, right: { label: 'Half size', value: n }, op: toA ? '<' : '>=', verdict: toA ? 'Still room in city A.' : 'City A is full, so the rest go to B.' },
    })
  }
  frames.push({ phase: 'done', activeLine: 8, pythonLine: P('return total'), message: `Minimum total cost: ${total}.`, snapshot: { ordered: assigned, k: people.length, n, total },
    why: `The loop stops here because all ${people.length} people have been assigned, ${n} to city A and ${n} to city B. The running total of ${total} is the smallest cost for this split.` })
  return { input: people, result: total, frames }
}

export const code = `function twoCitySchedulingCost(costs) {
  const n = costs.length / 2
  const ordered = [...costs].sort((x, y) => (x[0] - x[1]) - (y[0] - y[1]))
  let total = 0
  for (let k = 0; k < costs.length; k++) {
    total += k < n ? ordered[k][0] : ordered[k][1]
  }
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def two_city_scheduling_cost(costs):
    n = len(costs) // 2
    ordered = sorted(costs, key=lambda p: p[0] - p[1])
    total = 0
    for k in range(2 * n):
        total += ordered[k][0] if k < n else ordered[k][1]
    return total
`

export const pythonLineMap = {}
