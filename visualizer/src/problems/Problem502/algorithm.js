// Greedy IPO: sort projects by the capital they need. Each round, admit every project that is affordable now
// into a pool ordered by profit, then take the largest profit. Capital only grows, so no project is lost.
// The pool is kept as a list sorted by profit, largest first; its first entry plays the role of the max-heap top.

export const phases = [
  { id: 'init', label: 'Sort by capital', description: 'Pair each project with its capital and sort the pairs by capital, smallest first.' },
  { id: 'round', label: 'Start round', description: 'Begin one selection round with the capital held so far.' },
  { id: 'admit', label: 'Admit project', description: 'A project whose capital fits the current capital joins the pool of profits.' },
  { id: 'no_project', label: 'Nothing affordable', description: 'The pool is empty, so no further project can be chosen and the search stops.' },
  { id: 'pick', label: 'Pick largest profit', description: 'Take the largest profit from the pool. This is the best project that fits right now.' },
  { id: 'grow', label: 'Add profit', description: 'Add the chosen profit to the capital; the next round sees the larger capital.' },
  { id: 'done', label: 'Complete', description: 'Return the capital after at most k projects.' },
]

// Official constraints (checked against the local statement copy): 1 <= k <= 10^5, 0 <= w <= 10^9,
// 1 <= n <= 10^5 projects, 0 <= profits[i] <= 10^4, 0 <= capital[i] <= 10^9. The authored preset with k = 0
// is accepted as a boundary case that performs no selections.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with k, w, profits and capital.')
  }
  const { k, w, profits, capital } = parsed ?? {}
  if (!Number.isInteger(k) || k < 0 || k > 100000) throw new Error('k must be an integer from 0 to 10^5.')
  if (!Number.isInteger(w) || w < 0 || w > 1000000000) throw new Error('w must be an integer from 0 to 10^9.')
  if (!Array.isArray(profits) || !Array.isArray(capital)) throw new Error('profits and capital must be arrays.')
  if (profits.length !== capital.length) throw new Error('profits and capital must have the same length.')
  if (profits.length < 1 || profits.length > 100000) throw new Error('There must be between 1 and 10^5 projects.')
  profits.forEach((profit, index) => {
    if (!Number.isInteger(profit) || profit < 0 || profit > 10000) throw new Error(`profits[${index}] must be an integer from 0 to 10^4.`)
  })
  capital.forEach((cost, index) => {
    if (!Number.isInteger(cost) || cost < 0 || cost > 1000000000) throw new Error(`capital[${index}] must be an integer from 0 to 10^9.`)
  })
  return { k, w, profits, capital }
}

// Projects as {profit, capital}, sorted by capital. The scene uses this to list them.
export function sortedProjects({ profits, capital }) {
  return profits.map((profit, index) => ({ profit, capital: capital[index] })).sort((a, b) => a.capital - b.capital)
}

export function buildTrace({ k, w, profits, capital }) {
  const frames = []
  const projects = sortedProjects({ profits, capital })
  const n = projects.length
  const pool = []
  let capitalNow = w
  let next = 0
  const push = fields => frames.push({
    round: 0, w: capitalNow, admitted: next, available: [...pool], picked: null, admittedProfit: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2,
    why: `We sort the ${n} projects by the capital they need, so the affordable ones always sit at the front of the list. We start with capital ${w} and may pick up to ${k} projects.`,
    message: `Sorted ${n} project(s) by capital.` })

  for (let round = 1; round <= k; round++) {
    push({ phase: 'round', activeLine: 4, round,
      why: `Round ${round} starts with capital ${capitalNow}. The next pick must fit this capital, because capital is the only thing that unlocks projects.`,
      message: `Round ${round} with capital ${capitalNow}.` })
    while (next < n && projects[next].capital <= capitalNow) {
      const project = projects[next]
      next += 1
      pool.push(project.profit)
      pool.sort((a, b) => b - a)
      push({ phase: 'admit', activeLine: 6, round, admittedProfit: project.profit,
        why: `The next project needs capital ${project.capital}. We compare that with our capital ${capitalNow}. It fits, so its profit ${project.profit} joins the pool.`,
        compare: { left: { label: 'Project capital', value: project.capital }, right: { label: 'Current capital', value: capitalNow }, op: '<=', verdict: 'Affordable, so admit it.' },
        message: `Project (capital ${project.capital}, profit ${project.profit}) fits capital ${capitalNow}, so admit it.` })
    }
    if (pool.length === 0) {
      push({ phase: 'no_project', activeLine: 7, round,
        why: `The loop stops here because no project is affordable with capital ${capitalNow} and the pool is empty. No later round can add capital, so the search breaks out.`,
        message: `Round ${round}: no project is affordable, so stop.` })
      break
    }
    const best = pool.shift()
    push({ phase: 'pick', activeLine: 8, round, picked: best,
      why: `The pool holds ${pool.length + 1} affordable profit(s). We take the largest, ${best}, because capital only grows and this is the best choice available now.`,
      message: `Round ${round}: pick the largest profit ${best}.` })
    capitalNow += best
    push({ phase: 'grow', activeLine: 9, round, picked: best,
      why: `Adding ${best} raises the capital to ${capitalNow}. Projects that needed more capital may now become affordable in the next round.`,
      message: `Capital grows to ${capitalNow}.` })
  }

  push({ phase: 'done', activeLine: 10, round: k, w: capitalNow,
    why: `The loop ends here, either because all ${k} rounds ran or because no project was affordable. The final capital after the picks is ${capitalNow}.`,
    message: `Done. Final capital is ${capitalNow}.` })
  return { input: { k, w, profits, capital }, result: capitalNow, frames }
}

export const code = [
  'FUNCTION findMaximizedCapital(k, w, profits, capital)',
  '  projects ← (capital, profit) pairs sorted by capital ascending',
  '  i ← 0, available ← empty max-heap',
  '  FOR round FROM 1 TO k',
  '    WHILE i < n AND projects[i].capital ≤ w',
  '      PUSH projects[i].profit INTO available, i ← i + 1',
  '    IF available is empty THEN BREAK',
  '    best ← POP the largest profit FROM available',
  '    w ← w + best',
  '  RETURN w',
]

export const python = `import heapq

def find_maximized_capital(k, w, profits, capital):
    projects = sorted(zip(capital, profits))
    n = len(projects)
    available = []
    i = 0
    for _ in range(k):
        while i < n and projects[i][0] <= w:
            heapq.heappush(available, -projects[i][1])
            i += 1
        if not available:
            break
        w += -heapq.heappop(available)
    return w`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 6, 4: 8, 5: 9, 6: 10, 7: 12, 8: 14, 9: 14, 10: 15 }
