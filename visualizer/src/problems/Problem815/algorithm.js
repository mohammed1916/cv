export function parseInput(text) {
  const d = JSON.parse(text)
  const bad = () => new Error('Enter JSON {"routes": [[1,2,7],...], "source": 1, "target": 6}: 1-8 routes of 1-8 distinct stops, stop ids integers in [0, 99], source and target integers in [0, 99] (visualization caps).')
  if (!d || typeof d !== 'object' || !Array.isArray(d.routes)) throw bad()
  const isStop = v => Number.isInteger(v) && v >= 0 && v <= 99
  if (d.routes.length < 1 || d.routes.length > 8 || !isStop(d.source) || !isStop(d.target)) throw bad()
  if (!d.routes.every(r => Array.isArray(r) && r.length >= 1 && r.length <= 8 && r.every(isStop) && new Set(r).size === r.length)) throw bad()
  return { routes: d.routes.map(r => [...r]), source: d.source, target: d.target }
}
export function buildTrace({ routes, source, target }) {
  const frames = []
  let queue = [], seenStops = [], seenBuses = [], current = null
  const push = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, queue: queue.map(q => [...q]), seenStops: [...seenStops], seenBuses: [...seenBuses], current, bus: -1, why: '', compare: null, ...extra })
  push('start', L('if source equals target'), source === target ? 'Source equals target: zero buses needed.' : `Treat each bus as one hop: BFS over stops from ${source}; the BFS depth is the number of buses taken.`, { pythonLine: 2,
    why: source === target ? `The start and the target are both stop ${source}, so we are already there and no bus is needed.` : `We check the trivial case first. Stop ${source} is not the target ${target}, so the search must ride at least one bus.` })
  if (source === target) {
    push('done', L('return 0'), 'Answer: 0.', { pythonLine: 3, why: 'The loop never starts, because the answer is known before any search: zero buses.' })
    return { input: { routes, source, target }, result: 0, frames }
  }
  const stops = new Map()
  routes.forEach((route, i) => route.forEach(s => { if (!stops.has(s)) stops.set(s, []); stops.get(s).push(i) }))
  push('index', L('set stops[s]'), `Index stops to the buses serving them: ${[...stops.entries()].map(([s, b]) => `${s}: [${b.join(',')}]`).join('; ')}.`, { pythonLine: 7,
    why: 'To find the buses that serve a stop without rescanning every route, we record for each stop the list of bus indices that pass through it.' })
  queue = [[source, 0]]; seenStops = [source]
  push('seed', L('set queue to'), `Start at stop ${source} having taken 0 buses.`, { pythonLine: 8,
    why: `The queue begins with the source at depth 0. Each queue entry is a stop and the number of buses already taken to reach it.` })
  let result = -1
  outer: while (queue.length) {
    const [stop, buses] = queue.shift()
    current = stop
    push('pop', L('remove the front pair'), `Pop stop ${stop} (reached with ${buses} bus${buses === 1 ? '' : 'es'}). Try every bus serving it.`, { pythonLine: 11,
      why: `Take the front of the queue: stop ${stop}, reached with ${buses} bus${buses === 1 ? '' : 'es'}. Every bus through it is a candidate for the next ride.` })
    for (const b of stops.get(stop) || []) {
      if (seenBuses.includes(b)) {
        push('skip', L('if b is in seen_buses'), `Bus ${b} was already boarded earlier (reaching its stops sooner or equally fast), so skip it.`, { bus: b, pythonLine: 14,
          why: `Bus ${b} was boarded earlier from a stop at the same or smaller depth, so its stops are already queued. Boarding it again adds nothing.` })
        continue
      }
      seenBuses.push(b)
      const added = []
      for (const nxt of routes[b]) {
        if (nxt === target) {
          result = buses + 1
          push('found', L('if nxt equals target'), `Bus ${b} passes through target ${target}: ${buses + 1} bus${buses + 1 === 1 ? '' : 'es'}. BFS guarantees this is minimal.`, { bus: b, pythonLine: 17,
            why: `The loop stops here because stop ${nxt} is the target. Riding bus ${b} from depth ${buses} reaches it with ${buses + 1} bus${buses + 1 === 1 ? '' : 'es'}, and BFS visits depths in order, so no earlier arrival exists.`,
            compare: { left: { label: 'Stop', value: nxt }, right: { label: 'Target', value: target }, op: '=', verdict: 'They match, so the search ends.' } })
          break outer
        }
        if (!seenStops.includes(nxt)) { seenStops.push(nxt); queue.push([nxt, buses + 1]); added.push(nxt) }
      }
      push('board', L('add b to seen_buses'), `Board bus ${b} [${routes[b].join(', ')}]: ${added.length ? `new stops ${added.join(', ')} are reachable with ${buses + 1} buses` : 'it reaches no new stops'}.`, { bus: b, pythonLine: 15,
        why: added.length ? `Bus ${b} is boarded once. Each stop it serves that is new joins the queue at depth ${buses + 1}: ${added.join(', ')}.` : `Bus ${b} is boarded, but every stop it serves was already seen at the same or smaller depth, so nothing joins the queue.` })
    }
  }
  current = null
  push('done', result === -1 ? L('return -1') : L('return buses + 1'), result === -1 ? 'The queue emptied without touching the target: return -1.' : `Answer: ${result}.`, { pythonLine: result === -1 ? 22 : 18,
    why: result === -1 ? `The loop stops here because the queue is empty and the target was never reached. Target ${target} cannot be reached by any chain of buses, so the answer is -1.` : `The search returned ${result} at the first arrival, which is the fewest buses.` })
  return { input: { routes, source, target }, result, frames }
}
export const code = `if source equals target, return 0
set stops[s] to the list of bus indices i whose route contains stop s
set queue to [(source, 0)], seen_stops to {source}, and seen_buses to an empty set
while queue is not empty
  remove the front pair (stop, buses) from queue
  for each bus b in stops[stop]
    if b is in seen_buses, skip to the next bus
    add b to seen_buses
    for each next stop nxt in routes[b]
      if nxt equals target, return buses + 1
      if nxt is not in seen_stops, add nxt to seen_stops and append (nxt, buses + 1) to queue
return -1`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def num_buses_to_destination(routes, source, target):
    if source == target:
        return 0
    stops = {}
    for i, route in enumerate(routes):
        for s in route:
            stops.setdefault(s, []).append(i)
    queue = [(source, 0)]
    seen_stops, seen_buses = {source}, set()
    while queue:
        stop, buses = queue.pop(0)
        for b in stops.get(stop, []):
            if b in seen_buses:
                continue
            seen_buses.add(b)
            for nxt in routes[b]:
                if nxt == target:
                    return buses + 1
                if nxt not in seen_stops:
                    seen_stops.add(nxt)
                    queue.append((nxt, buses + 1))
    return -1
`
