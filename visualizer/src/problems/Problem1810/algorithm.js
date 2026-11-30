// Teaching model of the hidden-grid task. The robot learns a cell's entry cost only by stepping onto it, so the
// search first maps the reachable region with depth-first search, then runs Dijkstra on the recorded costs.
// Rules of this visual's own input: digits 0 to 9, 0 is a wall, entering a cell costs its digit, and the start
// cell costs nothing. Visual limit (not a task rule): at most 8 rows and 8 columns, because each frame keeps a snapshot.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin at (0, 0); its cost is never counted.' },
  { id: 'probe', label: 'Step and sense', description: 'Step into an open neighbour and learn its cost.' },
  { id: 'blocked', label: 'Wall', description: 'A wall stops the robot, and the cell is remembered as closed.' },
  { id: 'reach', label: 'Target found', description: 'The robot is standing on the target cell.' },
  { id: 'back', label: 'Step back', description: 'Return to the previous cell so the other directions can be tried.' },
  { id: 'dist', label: 'Known costs', description: 'Start the cheapest-cost search with the start cell at distance zero.' },
  { id: 'settle', label: 'Settle cell', description: 'Pick the unsettled cell with the smallest known cost; that cost is final.' },
  { id: 'relax', label: 'Relax neighbour', description: 'Compare the route through the settled cell with the known cost of a neighbour.' },
  { id: 'done', label: 'Result', description: 'Report the cheapest cost to the target, or -1.' },
]

// Input: a JSON object with grid (rows of digits) and target [row, col].
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with grid and target, for example {"grid":[[1,2],[3,4]],"target":[1,1]}.')
  }
  const grid = value?.grid
  const target = value?.target
  const rowsOk = Array.isArray(grid) && grid.length >= 1 && grid.length <= 8
    && grid.every(row => Array.isArray(row) && row.length === grid[0].length && row.length >= 1 && row.length <= 8
      && row.every(v => Number.isInteger(v) && v >= 0 && v <= 9))
  if (!rowsOk) throw new Error('grid must have 1 to 8 rows of equal length, each cell a digit from 0 to 9.')
  if (grid[0][0] === 0) throw new Error('The robot starts at (0, 0), so that cell must be open.')
  if (!Array.isArray(target) || target.length !== 2 || !Number.isInteger(target[0]) || !Number.isInteger(target[1])
    || target[0] < 0 || target[1] < 0 || target[0] >= grid.length || target[1] >= grid[0].length) {
    throw new Error('target must be [row, col] inside the grid.')
  }
  if (grid[target[0]][target[1]] === 0) throw new Error('The target must be an open cell.')
  return { grid: grid.map(row => [...row]), target: [target[0], target[1]] }
}

// Pseudocode, one entry per line. Line numbers are the ones frames highlight.
export const code = [
  'FUNCTION minimumCost(master, target)',
  '  cost ← {(0, 0): 0}; seen ← {(0, 0)}; found ← (start is target)',
  '  FUNCTION explore(r, c)',
  '    FOR EACH direction d with step (dr, dc) and reverse back',
  '      next ← (r + dr, c + dc); IF next is seen THEN CONTINUE; mark next seen',
  '      IF master.canMove(d) THEN',
  '        cost[next] ← master.move(d)',
  '        IF master.isTarget() THEN found ← true',
  '        explore(next)',
  '        master.move(back)',
  '  explore(0, 0)',
  '  IF NOT found THEN RETURN -1',
  '  dist ← {(0, 0): 0}; settled ← {}',
  '  WHILE some unsettled cell has a known distance',
  '    cur ← unsettled cell with the smallest dist',
  '    IF cur = target THEN RETURN dist[cur]',
  '    mark cur settled',
  '    FOR EACH neighbour nk of cur IN cost AND NOT settled',
  '      candidate ← dist[cur] + cost[nk]',
  '      IF nk has no dist OR candidate < dist[nk] THEN dist[nk] ← candidate',
  '  RETURN -1',
]

// Python text that matches the pseudocode above (the master interface is the same one the pseudocode names).
const PYTHON_LINES = [
  'def minimum_cost(master, target):',
  "    MOVES = [('U', -1, 0, 'D'), ('D', 1, 0, 'U'), ('L', 0, -1, 'R'), ('R', 0, 1, 'L')]",
  '    cost = {(0, 0): 0}',
  '    seen = {(0, 0)}',
  '    found = master.is_target()',
  '    def explore(r, c):',
  '        nonlocal found',
  '        for d, dr, dc, back in MOVES:',
  '            nxt = (r + dr, c + dc)',
  '            if nxt in seen:',
  '                continue',
  '            seen.add(nxt)',
  '            if master.can_move(d):',
  '                cost[nxt] = master.move(d)',
  '                if master.is_target():',
  '                    found = True',
  '                explore(*nxt)',
  '                master.move(back)',
  '    explore(0, 0)',
  '    if not found:',
  '        return -1',
  '    dist, settled = {(0, 0): 0}, set()',
  '    while any(k not in settled for k in dist):',
  '        cur = min((k for k in dist if k not in settled), key=lambda k: dist[k])',
  '        if cur == target:',
  '            return dist[cur]',
  '        settled.add(cur)',
  '        r, c = cur',
  '        for _, dr, dc, _ in MOVES:',
  '            nk = (r + dr, c + dc)',
  '            if nk in cost and nk not in settled:',
  '                candidate = dist[cur] + cost[nk]',
  '                if nk not in dist or candidate < dist[nk]:',
  '                    dist[nk] = candidate',
  '    return -1',
]
export const python = PYTHON_LINES.join('\n')

// Pseudocode line -> Python line (1-based), for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 3, 3: 6, 4: 8, 5: 10, 6: 13, 7: 14, 8: 15, 9: 17, 10: 18, 11: 19, 12: 20, 13: 22, 14: 23, 15: 24, 16: 25, 17: 27, 18: 31, 19: 32, 20: 34, 21: 35 }

const MOVES = [['U', -1, 0, 'D'], ['D', 1, 0, 'U'], ['L', 0, -1, 'R'], ['R', 0, 1, 'L']]

// Trace: explore the reachable region, then run Dijkstra over the cells the robot has sensed.
export function buildTrace({ grid, target }) {
  const rows = grid.length, cols = grid[0].length
  const key = (r, c) => `${r},${c}`
  const inside = (r, c) => r >= 0 && c >= 0 && r < rows && c < cols
  const tkey = key(target[0], target[1])
  const cost = new Map([[key(0, 0), 0]])
  const seen = new Set([key(0, 0)])
  const walls = new Set()
  const dist = new Map()
  const settled = new Set()
  const frames = []
  let pos = [0, 0]
  let found = tkey === key(0, 0)

  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, pythonLine: pythonLineMap[activeLine], message,
    why: extra.why ?? null, compare: extra.compare ?? null, current: extra.current ?? null,
    pos: [...pos], cost: Object.fromEntries(cost), walls: [...walls],
    dist: Object.fromEntries(dist), settled: [...settled],
  })

  snap('start', 2, 'Start at (0, 0). Its cost is never counted.', { why: 'The robot already stands on the start cell, so the search begins there with no cost.' })

  const explore = (r, c) => {
    for (const [move, dr, dc, back] of MOVES) {
      const nr = r + dr, nc = c + dc, nk = key(nr, nc)
      if (seen.has(nk)) continue
      seen.add(nk)
      if (!(inside(nr, nc) && grid[nr][nc] > 0)) {
        walls.add(nk)
        snap('blocked', 6, `The ${move} neighbour of (${r}, ${c}) is a wall, so the robot stays put.`, { why: 'A wall cannot be entered, so the search remembers it and never tries it again.' })
        continue
      }
      pos = [nr, nc]
      cost.set(nk, grid[nr][nc])
      snap('probe', 7, `Step ${move} into (${nr}, ${nc}); its cost is ${grid[nr][nc]}.`, { why: 'A cell reveals its cost only when the robot stands on it, so the search has to step there.' })
      if (nk === tkey) {
        found = true
        snap('reach', 8, `The robot is on the target at (${nr}, ${nc}).`, { why: 'The target is recognised only after stepping onto it, so the search records that it was found.' })
      }
      explore(nr, nc)
      pos = [r, c]
      snap('back', 10, `Step ${back} back to (${r}, ${c}) so the other directions can be tried.`, { why: 'The robot must return to the cell it came from, so the next direction starts from the right place.' })
    }
  }
  explore(0, 0)

  if (!found) {
    snap('done', 12, 'The target was never reached, so no route exists.', { why: 'Without reaching the target, no route can be costed, so the answer is -1.' })
    return { input: { grid, target }, result: -1, frames }
  }

  dist.set(key(0, 0), 0)
  snap('dist', 13, 'Record distance zero for the start cell; every other cell is still unknown.', { why: 'Dijkstra needs a known cost to begin, and it grows outward using the costs that were sensed.' })

  while ([...dist.keys()].some(k => !settled.has(k))) {
    const open = [...dist.keys()].filter(k => !settled.has(k))
    let cur = open[0]
    for (const k of open) if (dist.get(k) < dist.get(cur)) cur = k
    const rest = open.filter(k => k !== cur)
    const nextCost = rest.length ? Math.min(...rest.map(k => dist.get(k))) : null
    const [cr, cc] = cur.split(',').map(Number)
    snap('settle', 15, `Cell (${cr}, ${cc}) has the smallest known cost, ${dist.get(cur)}.`, {
      current: cur,
      why: 'The cell with the smallest known cost cannot be improved later, because every remaining route costs at least as much.',
      compare: nextCost === null ? null : { left: { label: `Cost to (${cr}, ${cc})`, value: dist.get(cur) }, right: { label: 'Next unsettled cell', value: nextCost }, op: '<=', verdict: 'Nothing unsettled is cheaper, so this cost is final.' },
    })
    if (cur === tkey) {
      const answer = dist.get(cur)
      snap('done', 16, `The target is settled with cost ${answer}.`, {
        current: cur,
        why: 'The target is settled, so its distance is the cheapest possible one.',
        compare: { left: { label: 'Cost to target', value: answer }, right: { label: 'Unreachable marker', value: -1 }, op: '≠', verdict: 'Reachable, so report the cost.' },
      })
      return { input: { grid, target }, result: answer, frames }
    }
    settled.add(cur)
    for (const [, dr, dc] of MOVES) {
      const nr = cr + dr, nc = cc + dc, nk = key(nr, nc)
      if (cost.has(nk) && !settled.has(nk)) {
        const candidate = dist.get(cur) + cost.get(nk)
        if (!dist.has(nk)) {
          dist.set(nk, candidate)
          snap('relax', 20, `No cost is known for (${nr}, ${nc}) yet, so record ${candidate}.`, { current: cur, why: 'The first route found to a neighbour is the only one so far, so it is recorded.' })
        } else if (candidate < dist.get(nk)) {
          const old = dist.get(nk)
          dist.set(nk, candidate)
          snap('relax', 20, `The route through (${cr}, ${cc}) is cheaper for (${nr}, ${nc}), so update it to ${candidate}.`, {
            current: cur,
            why: 'A cheaper route to a neighbour replaces the older cost, because the shortest route is the one we want.',
            compare: { left: { label: `Route through (${cr}, ${cc})`, value: candidate }, right: { label: `Known cost of (${nr}, ${nc})`, value: old }, op: '<', verdict: 'Cheaper, so update the cost.' },
          })
        } else {
          snap('relax', 20, `The route through (${cr}, ${cc}) is not cheaper for (${nr}, ${nc}), so keep ${dist.get(nk)}.`, {
            current: cur,
            why: 'A route that is not cheaper gives nothing new, so the known cost stays.',
            compare: { left: { label: `Route through (${cr}, ${cc})`, value: candidate }, right: { label: `Known cost of (${nr}, ${nc})`, value: dist.get(nk) }, op: '>=', verdict: 'Not cheaper, so keep the old cost.' },
          })
        }
      }
    }
  }

  snap('done', 21, 'No unsettled cell is left, so the target is unreachable.', { why: 'When no cell with a known cost is left to settle, the target cannot be reached.' })
  return { input: { grid, target }, result: -1, frames }
}
