export function parseInput(text) {
  const grid = JSON.parse(text)
  if (!Array.isArray(grid) || !grid.length || grid.length > 8 || grid.some(r => typeof r !== 'string')) throw new Error('Enter a JSON array of 1 to 8 strings (rows).')
  const cols = grid[0].length
  if (cols < 1 || cols > 8 || grid.some(r => r.length !== cols)) throw new Error('All rows must have the same length, 1 to 8 (visualization cap).')
  let starts = 0
  const keys = [], locks = []
  for (const row of grid) for (const ch of row) {
    if (!/^[.#@a-fA-F]$/.test(ch)) throw new Error(`Invalid character "${ch}". Use . # @ and letters a-f / A-F.`)
    if (ch === '@') starts++
    else if (ch >= 'a' && ch <= 'f') keys.push(ch)
    else if (ch >= 'A' && ch <= 'F') locks.push(ch.toLowerCase())
  }
  if (starts !== 1) throw new Error('The grid needs exactly one start cell "@".')
  if (!keys.length) throw new Error('The grid needs at least one key.')
  if (new Set(keys).size !== keys.length || new Set(locks).size !== locks.length) throw new Error('Each key and each lock may appear at most once.')
  const sorted = [...keys].sort()
  if (sorted.some((c, i) => c !== String.fromCharCode(97 + i))) throw new Error('Keys must be the consecutive letters a, b, c, ... starting at a.')
  if (locks.some(l => !keys.includes(l))) throw new Error('Every lock needs a matching key.')
  return grid
}

export function buildTrace(grid) {
  const m = grid.length, n = grid[0].length
  let sr = 0, sc = 0, k = 0
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    if (grid[r][c] === '@') { sr = r; sc = c }
    if (grid[r][c] >= 'a' && grid[r][c] <= 'f') k++
  }
  const full = (1 << k) - 1
  const frames = []
  const pops = []
  let queue = [[sr, sc, 0]]
  const seen = new Set([`${sr},${sc},0`])
  const f = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, r: sr, c: sc, mask: 0, steps: 0, popped: -1, queueSize: queue.length, seenSize: seen.size, ...extra })
  f('start', L('find the start cell'), `Start at (${sr}, ${sc}) holding no keys. A state is (row, column, keys held); ${k} keys means full mask ${full.toString(2).padStart(k, '0')}.`, { pythonLine: 15, why: 'We search over states, not cells, because the same cell with different keys opens different doors. The start state holds no keys, so its mask is 0.' })
  let steps = 0
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  while (queue.length) {
    const level = queue
    queue = []
    for (let t = 0; t < level.length; t++) {
      const [r, c, mask] = level[t]
      pops.push([r, c])
      const rest = level.length - t - 1 + queue.length
      if (mask === full) {
        f('done', L('if the keys held are full'), `State (${r}, ${c}) holds every key after ${steps} moves: that is the shortest path.`, { r, c, mask, steps, popped: pops.length - 1, queueSize: rest, pythonLine: 23, why: `The loop stops here because state (${r}, ${c}) holds every key. Every move costs one, so this first full state is the shortest path at ${steps} moves.`, compare: { left: { label: 'Keys held', value: countBits(mask) }, right: { label: 'Keys needed', value: k }, op: '=', verdict: 'All keys are held, so the search is done.' } })
        return { input: grid, pops, result: steps, frames }
      }
      f('pop', L('take the next state'), `Pop (${r}, ${c}) with keys ${mask.toString(2).padStart(k, '0')} at distance ${steps}.`, { r, c, mask, steps, popped: pops.length - 1, queueSize: rest, pythonLine: 21, why: `Take (${r}, ${c}) from the front of the queue at ${steps} moves. It holds ${countBits(mask)} of ${k} keys, so its neighbours are one move further.` })
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc
        if (nr < 0 || nc < 0 || nr >= m || nc >= n || grid[nr][nc] === '#') continue
        const ch = grid[nr][nc]
        let nmask = mask
        if (ch >= 'a' && ch <= 'f') nmask |= 1 << (ch.charCodeAt(0) - 97)
        if (ch >= 'A' && ch <= 'F' && !((mask >> (ch.charCodeAt(0) - 65)) & 1)) {
          f('blocked', L('a lock whose key is not held'), `Lock ${ch} at (${nr}, ${nc}) needs key ${ch.toLowerCase()}, which we do not hold. Skip.`, { r, c, mask, steps, popped: pops.length - 1, queueSize: rest, tr: nr, tc: nc, pythonLine: 35, why: `Lock ${ch} needs key ${ch.toLowerCase()}. Its bit is not set in the mask, so this door cannot be passed yet.`, compare: { left: { label: `Key bit ${ch.toLowerCase()} held`, value: 0 }, right: { label: 'Required', value: 1 }, op: '!=', verdict: 'The bit is missing, so the lock blocks this move.' } })
          continue
        }
        const key = `${nr},${nc},${nmask}`
        if (seen.has(key)) continue
        seen.add(key); queue.push([nr, nc, nmask])
        f('push', L('is not seen, mark it seen'), `Move to (${nr}, ${nc})${nmask !== mask ? ` and pick up key ${ch}` : ''}: new state with keys ${nmask.toString(2).padStart(k, '0')}.`, { r, c, mask, steps, popped: pops.length - 1, queueSize: rest + 1, tr: nr, tc: nc, nmask, pythonLine: 37, why: `The state (${nr}, ${nc}) with its new keys has not been seen, so it is new. Marking it seen stops the same state entering the queue twice.` })
      }
    }
    steps++
  }
  f('done', L('return -1'), 'No reachable state holds all keys, so the answer is -1.', { popped: pops.length - 1, pythonLine: 40, why: 'The loop stops here because the queue is empty, so no reachable state holds every key. The answer is -1.' })
  return { input: grid, pops, result: -1, frames }
}

export const code = `find the start cell @ and count the keys
let full be the mask with one bit per key
queue holds the start state (row, column, no keys), marked seen
let steps be 0
while the queue is not empty do
  for each state currently in the queue do
    take the next state (row, column, keys) out of the queue
    if the keys held are full then return steps
    for each direction (down, up, right, left) do
      let (nr, nc) be the neighbour cell in that direction
      if it is outside the grid or a wall, skip it
      let new keys be the keys held, plus the key on that cell if any
      if the cell is a lock whose key is not held, skip it
      if (nr, nc, new keys) is not seen, mark it seen and add it to the queue
  increase steps by 1
return -1`.split('\n').map((text, index) => ({ line: index + 1, text }))

const countBits = m => (m.toString(2).match(/1/g) || []).length

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque


def shortest_path_all_keys(grid):
    m, n = len(grid), len(grid[0])
    sr, sc = 0, 0
    count_keys = 0
    for r in range(m):
        for c in range(n):
            ch = grid[r][c]
            if ch == '@':
                sr, sc = r, c
            elif ch.islower():
                count_keys += 1
    full = (1 << count_keys) - 1
    queue = deque([(sr, sc, 0)])
    seen = {(sr, sc, 0)}
    steps = 0
    while queue:
        for _ in range(len(queue)):
            r, c, mask = queue.popleft()
            if mask == full:
                return steps
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if not (0 <= nr < m and 0 <= nc < n):
                    continue
                ch = grid[nr][nc]
                if ch == '#':
                    continue
                nmask = mask
                if ch.islower():
                    nmask |= 1 << (ord(ch) - 97)
                if ch.isupper() and not (mask >> (ord(ch) - 65)) & 1:
                    continue
                if (nr, nc, nmask) not in seen:
                    seen.add((nr, nc, nmask))
                    queue.append((nr, nc, nmask))
        steps += 1
    return -1
`
