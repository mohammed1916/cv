// Hierholzer's algorithm on a directed multigraph. Each airport's outgoing tickets are kept in sorted order, so the walk
// always takes the smallest destination first. When an airport has no tickets left, it is a dead end. Dead ends are
// pushed onto the route, which is reversed at the end. The route is the itinerary.

export const phases = [
  { id: 'sort', label: 'Sort tickets', description: 'Order tickets by origin, then destination, so each airport lists its destinations smallest first.' },
  { id: 'build', label: 'Build adjacency', description: 'Add each sorted ticket to the list of its origin airport.' },
  { id: 'init', label: 'Start at JFK', description: 'The walk starts at JFK. The stack holds the airports of the walk in progress.' },
  { id: 'peek', label: 'Check top', description: 'Look at the airport on top of the stack and check for unused tickets.' },
  { id: 'advance', label: 'Take smallest ticket', description: 'Use the smallest unused destination and push it onto the stack. The ticket is consumed.' },
  { id: 'backtrack', label: 'Dead end', description: 'No unused tickets leave this airport, so pop it into the route.' },
  { id: 'done', label: 'Complete', description: 'The route is in reverse order. Reverse it to read the itinerary.' },
]

// Official constraints (checked against the local statement copy): 1 <= tickets.length <= 300, each ticket is a pair of
// 3-letter uppercase airport codes, and from != to. The statement guarantees that one valid itinerary exists.
// Starting at JFK is the statement's start rule; it is not in the constraint excerpt in the local copy (unverified there).
const FORMAT = 'Input must be an array of [from, to] string pairs, e.g. [["JFK","SFO"],["SFO","ATL"]].'

export function parseInput(text) {
  let tickets
  try {
    tickets = JSON.parse(String(text ?? ''))
  } catch (error) {
    throw new Error(error.message)
  }
  if (!Array.isArray(tickets)) throw new Error(FORMAT)
  if (tickets.length < 1 || tickets.length > 300) throw new Error('Use between 1 and 300 tickets.')
  for (const ticket of tickets) {
    if (!Array.isArray(ticket) || ticket.length !== 2 || typeof ticket[0] !== 'string' || typeof ticket[1] !== 'string') throw new Error(FORMAT)
    if (!/^[A-Z]{3}$/.test(ticket[0]) || !/^[A-Z]{3}$/.test(ticket[1])) throw new Error('Airport codes must be 3 uppercase letters.')
    if (ticket[0] === ticket[1]) throw new Error('A ticket must go from one airport to a different airport.')
  }
  if (!tickets.some(([from]) => from === 'JFK')) throw new Error('The itinerary must start at JFK, so at least one ticket must leave JFK.')
  return { tickets: tickets.map(([from, to]) => [from, to]) }
}

function compareTickets(a, b) {
  if (a[0] !== b[0]) return a[0] < b[0] ? -1 : 1
  if (a[1] !== b[1]) return a[1] < b[1] ? -1 : 1
  return 0
}

export function buildTrace(input) {
  const sorted = [...input.tickets].sort(compareTickets)
  const frames = []
  const graph = {}
  let stack = []
  let route = []
  const snapshotGraph = () => Object.fromEntries(Object.entries(graph).map(([airport, dests]) => [airport, [...dests]]))
  const push = fields => frames.push({
    graph: snapshotGraph(),
    stack: [...stack],
    route: [...route],
    current: null,
    edge: null,
    appended: null,
    sorted: sorted.map(ticket => [...ticket]),
    itinerary: null,
    ...fields,
  })

  push({ phase: 'sort', activeLine: 3, why: 'We take the smallest unused ticket from the current airport and repeat until that airport has no tickets left. Sorting first lets the walk always see the smallest destination.', compare: null, message: `Sort all ${sorted.length} tickets so each airport's destinations are in lexical order.` })

  for (const [from, to] of sorted) {
    if (!graph[from]) graph[from] = []
    graph[from].push(to)
    push({ phase: 'build', activeLine: 4, edge: { from, to }, why: `Filing ${from} -> ${to} under ${from} means ${from} can now offer ${to} as its next stop.`, compare: null, message: `Add ticket ${from} -> ${to} to the list of ${from}.` })
  }

  stack = ['JFK']
  push({ phase: 'init', activeLine: 5, current: 'JFK', why: 'The walk starts at JFK, so JFK goes on the stack first. The route stays empty until the first dead end.', compare: null, message: 'Start the walk at JFK: route = [], stack = [JFK].' })

  while (stack.length > 0) {
    const airport = stack[stack.length - 1]
    push({ phase: 'peek', activeLine: 7, current: airport, why: `The top of the stack is ${airport}. If it still has an unused ticket the walk continues; otherwise it is a dead end.`, compare: { left: { label: `Tickets left at ${airport}`, value: (graph[airport] ?? []).length }, right: { label: 'Needed to move on', value: 1 }, op: (graph[airport] ?? []).length > 0 ? '>=' : '<', verdict: (graph[airport] ?? []).length > 0 ? 'Unused tickets exist, so take one.' : 'None left, so this is a dead end.' }, message: `Top of the stack is ${airport}. Check whether it still has unused tickets.` })
    const dests = graph[airport]
    if (dests && dests.length > 0) {
      const next = dests.shift()
      stack.push(next)
      push({ phase: 'advance', activeLine: 9, current: next, edge: { from: airport, to: next },
        why: `${airport} still has tickets, so take the smallest, ${next}. That ticket is used up and the walk moves on to ${next}.`,
        compare: { left: { label: `Tickets left at ${airport}`, value: (graph[airport] ?? []).length }, right: { label: 'Needed', value: 1 }, op: '>=', verdict: `${next} was the smallest remaining destination.` },
        message: `${airport} has unused tickets. Take the smallest, ${airport} -> ${next}, and push ${next}.` })
    } else {
      const done = stack.pop()
      route.push(done)
      push({ phase: 'backtrack', activeLine: 11, current: stack.length ? stack[stack.length - 1] : null, appended: done,
        why: `The loop stops going forward at ${done} because it has no tickets left. ${done} is a dead end, so it moves into the route and the walk backs up.`,
        compare: { left: { label: `Tickets left at ${done}`, value: 0 }, right: { label: 'Needed', value: 1 }, op: '<', verdict: 'Zero, so it is popped into the route.' },
        message: `${done} has no unused tickets, so it is a dead end. Pop it into the route.` })
    }
  }

  const itinerary = [...route].reverse()
  // The walk must use every ticket once: each consecutive pair must be a ticket, and the pairs must match the tickets.
  const unmatched = new Map()
  for (const [from, to] of sorted) unmatched.set(`${from}>${to}`, (unmatched.get(`${from}>${to}`) ?? 0) + 1)
  let valid = itinerary.length === sorted.length + 1
  for (let i = 0; valid && i + 1 < itinerary.length; i++) {
    const key = `${itinerary[i]}>${itinerary[i + 1]}`
    const left = (unmatched.get(key) ?? 0) - 1
    if (left < 0) valid = false
    unmatched.set(key, left)
  }
  if (!valid) throw new Error('These tickets do not form one itinerary that uses every ticket once.')
  push({ phase: 'done', activeLine: 12, current: null, itinerary, why: 'The stack is empty, so the route holds the airports in reverse. Reversing it gives the itinerary, and the loop has stopped.', compare: null,
    message: `Stack empty. Reverse the route: ${itinerary.join(' -> ')}.` })
  return { input, result: itinerary, frames }
}

export const code = [
  'FUNCTION findItinerary(tickets)',
  '  graph ← map from airport to empty list',
  '  FOR EACH (from, to) IN sorted(tickets)',
  '    APPEND to TO graph[from]',
  '  route ← empty list; stack ← ["JFK"]',
  '  WHILE stack is not empty',
  '    airport ← top of stack',
  '    IF graph[airport] is not empty THEN',
  '      APPEND removeFirst(graph[airport]) TO stack',
  '    ELSE',
  '      APPEND pop(stack) TO route',
  '  RETURN reverse(route)',
]

export const python = `from collections import defaultdict

def find_itinerary(tickets):
    graph = defaultdict(list)
    for src, dst in sorted(tickets):
        graph[src].append(dst)
    route, stack = [], ["JFK"]
    while stack:
        airport = stack[-1]
        if graph[airport]:
            stack.append(graph[airport].pop(0))
        else:
            route.append(stack.pop())
    return route[::-1]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14 }
