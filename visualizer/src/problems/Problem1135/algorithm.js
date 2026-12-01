// Minimum cost to connect all cities with roads, using Kruskal's method:
// take roads from cheapest to most expensive and keep a road only when it joins two different groups.

const CITY_LIMIT = 8
const ROAD_LIMIT = 20
const COST_LIMIT = 1000

export const phases = [
  { id: 'start', label: 'Start', description: 'Give every city its own group.' },
  { id: 'sort', label: 'Sort roads', description: 'Order the roads from cheapest to most expensive.' },
  { id: 'consider', label: 'Consider road', description: 'Look at the next cheapest road and find the group of each end.' },
  { id: 'join', label: 'Join', description: 'The ends are in different groups, so build the road.' },
  { id: 'skip', label: 'Skip', description: 'The ends are already connected, so this road would form a loop.' },
  { id: 'done', label: 'Result', description: 'Return the total cost, or -1 when some city is unreachable.' },
]

export function parseInput(text) {
  let obj = text
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj) } catch { throw new Error('Use a JSON object with cities and roads.') }
  }
  if (!obj || typeof obj !== 'object' || !Number.isInteger(obj.cities) || !Array.isArray(obj.roads)) {
    throw new Error('Use an object with an integer cities and a list roads of [a, b, cost].')
  }
  const { cities, roads } = obj
  if (cities < 1 || cities > CITY_LIMIT) throw new Error(`cities must be from 1 to ${CITY_LIMIT} in this visualization.`)
  if (roads.length > ROAD_LIMIT) throw new Error(`At most ${ROAD_LIMIT} roads in this visualization.`)
  for (const road of roads) {
    if (!Array.isArray(road) || road.length !== 3) throw new Error('Each road is [a, b, cost].')
    const [a, b, cost] = road
    if (![a, b].every(c => Number.isInteger(c) && c >= 1 && c <= cities)) throw new Error('Road ends are city numbers from 1 to cities.')
    if (!Number.isInteger(cost) || cost < 0 || cost > COST_LIMIT) throw new Error(`Road costs are integers from 0 to ${COST_LIMIT}.`)
  }
  return { cities, roads }
}

export const code = `function minimumCost(cities, roads) {
  const parent = Array.from({ length: cities + 1 }, (_, i) => i)
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }
  const sorted = [...roads].sort((p, q) => p[2] - q[2])
  let total = 0
  let used = 0
  for (const [a, b, cost] of sorted) {
    const ra = find(a)
    const rb = find(b)
    if (ra !== rb) {
      parent[ra] = rb
      total += cost
      used++
    }
  }
  return used === cities - 1 ? total : -1
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def minimum_cost(cities, roads):
    parent = list(range(cities + 1))

    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x

    total = used = 0
    for a, b, cost in sorted(roads, key=lambda road: road[2]):
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            total += cost
            used += 1
    return total if used == cities - 1 else -1
`

const P = text => python.split('\n').findIndex(line => line.includes(text)) + 1

export function buildTrace(input) {
  const { cities, roads } = parseInput(input)
  const parent = Array.from({ length: cities + 1 }, (_, i) => i)
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }
  const snap = (extra = {}) => ({ parent: parent.slice(1), joined: [...extra.joined ?? []], total: extra.total ?? 0, current: extra.current ?? null })
  const frames = [{
    phase: 'start', activeLine: 2, pythonLine: P('parent = list('),
    why: `Every city starts in its own group, because no road has been built yet. We will repeat the check for each road in cost order and stop when the roads run out.`,
    compare: null,
    message: `Start with ${cities} separate ${cities === 1 ? 'city' : 'cities'}.`,
    snapshot: snap(),
  }]
  const sorted = roads.map((road, index) => ({ road, index })).sort((p, q) => p.road[2] - q.road[2] || p.index - q.index)
  frames.push({
    phase: 'sort', activeLine: 4, pythonLine: P('sorted(roads'),
    why: 'Sorting by cost puts the cheapest road first. Taking cheap roads first is what keeps the total as small as possible.',
    compare: null,
    message: `Sorted roads by cost: ${sorted.map(s => `${s.road[0]}-${s.road[1]} (${s.road[2]})`).join(', ') || 'none'}.`,
    snapshot: snap(),
  })
  const joined = []
  let total = 0
  for (const { road: [a, b, cost] } of sorted) {
    const ra = find(a)
    const rb = find(b)
    frames.push({
      phase: 'consider', activeLine: 8, pythonLine: P('ra, rb = find'),
      why: `Road ${a}-${b} costs ${cost}, the cheapest road not yet decided. We find the group of city ${a} and the group of city ${b} to see whether the road would join two groups.`,
      compare: { left: { label: `Group of city ${a}`, value: ra }, right: { label: `Group of city ${b}`, value: rb }, op: ra !== rb ? '!=' : '==', verdict: ra !== rb ? 'Different groups, so the road can be built.' : 'Same group, so the road would make a loop.' },
      message: `Road ${a}-${b} costs ${cost}. ${ra !== rb ? 'Its ends are in different groups.' : 'Its ends are already in one group.'}`,
      snapshot: snap({ joined: [...joined], total, current: [a, b] }),
    })
    if (ra !== rb) {
      parent[ra] = rb
      total += cost
      joined.push([a, b])
      frames.push({
        phase: 'join', activeLine: 11, pythonLine: P('parent[ra] = rb'),
        why: `The two groups are now merged by this road, so cities ${a} and ${b} are connected. The cost ${cost} is added, making the total ${total}.`,
        compare: null,
        message: `Build road ${a}-${b}. Total cost is now ${total}.`,
        snapshot: snap({ joined: [...joined], total, current: [a, b] }),
      })
    } else {
      frames.push({
        phase: 'skip', activeLine: 10, pythonLine: P('if ra != rb'),
        why: `Cities ${a} and ${b} are already connected through earlier roads. Building this road would add cost without connecting anything new, so it is skipped and the loop moves on.`,
        compare: null,
        message: `Skip road ${a}-${b}. It would connect cities that are already linked.`,
        snapshot: snap({ joined: [...joined], total, current: [a, b] }),
      })
    }
  }
  const result = joined.length === cities - 1 ? total : -1
  frames.push({
    phase: 'done', activeLine: 16, pythonLine: P('return total if'),
    why: `The loop stops here because all ${sorted.length} roads have been considered. ${result === -1 ? `Only ${joined.length} were built, so some city is cut off and -1 is returned.` : `${joined.length} roads now connect all ${cities} cities, so the total ${total} is returned.`}`,
    compare: { left: { label: 'Roads built', value: joined.length }, right: { label: 'Cities minus one', value: cities - 1 }, op: joined.length === cities - 1 ? '==' : '!=', verdict: joined.length === cities - 1 ? 'Enough roads, so every city is connected.' : 'Too few roads, so some city is unreachable.' },
    message: result === -1 ? `Only ${joined.length} road${joined.length === 1 ? '' : 's'} were built, so some city cannot be reached.` : `All cities are connected with total cost ${result}.`,
    snapshot: snap({ joined: [...joined], total, current: null }),
  })
  return { input: { cities, roads }, result, frames }
}
