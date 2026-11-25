// Random flip without repeats: keep a virtual array of the cells that are still unflipped.
// A random index r in [0, total) is drawn; the mapping redirects r to the cell it stands for and
// moves the last unflipped entry into slot r, so each draw is O(1) and every cell is returned once.
//
// The trace replays explicit draws instead of calling a random generator, so each run is reproducible.
// Input is JSON such as {"m":4,"n":5,"draws":[0,3,"reset",2]}: an integer draw r must satisfy
// 0 <= r < (cells still unflipped), and the string "reset" restores every cell.

export const VISUAL_LIMIT = { cells: 400, draws: 60 }

export const phases = [
  { id: 'init', label: 'Start', description: 'Set total = m × n and an empty mapping (no cell has been redirected yet).' },
  { id: 'draw', label: 'Draw index', description: 'Pick r in [0, total). This is the only random step in the real method.' },
  { id: 'swap', label: 'Redirect', description: 'Shrink total, find the cell that r stands for, and move the last slot into r.' },
  { id: 'return', label: 'Return cell', description: 'Convert the cell number to [row, column] and return it.' },
  { id: 'reset', label: 'Reset', description: 'Make every cell available again and forget all redirections.' },
  { id: 'done', label: 'Complete', description: 'Every draw has been replayed; the returned cells are listed in order.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON such as {"m":4,"n":5,"draws":[0,3,"reset",2]}.')
  }
  const { m, n, draws } = parsed ?? {}
  if (!Number.isInteger(m) || m < 1) throw new Error('m must be an integer >= 1.')
  if (!Number.isInteger(n) || n < 1) throw new Error('n must be an integer >= 1.')
  if (m * n > VISUAL_LIMIT.cells) throw new Error(`Visual limit: m × n must be at most ${VISUAL_LIMIT.cells}.`)
  if (!Array.isArray(draws)) throw new Error('draws must be an array of integers and "reset" entries.')
  if (draws.length > VISUAL_LIMIT.draws) throw new Error(`Visual limit: at most ${VISUAL_LIMIT.draws} draws are replayed.`)

  let remaining = m * n
  draws.forEach((draw, index) => {
    if (draw === 'reset') { remaining = m * n; return }
    if (!Number.isInteger(draw)) throw new Error(`Draw ${index} must be an integer or "reset".`)
    if (remaining === 0) throw new Error(`Draw ${index} has no unflipped cell left; add "reset" first.`)
    if (draw < 0 || draw >= remaining) throw new Error(`Draw ${index} must be in [0, ${remaining}).`)
    remaining -= 1
  })
  return { m, n, draws: [...draws] }
}

// Pure single flip: returns the cell and the next state, so frames can keep their own snapshots.
function flipStep(state, r) {
  const total = state.total - 1
  const mapping = new Map(state.mapping)
  const cell = mapping.has(r) ? mapping.get(r) : r
  mapping.set(r, mapping.has(total) ? mapping.get(total) : total)
  return { total, mapping, cell }
}

const sortedPairs = mapping => [...mapping.entries()].sort((a, b) => a[0] - b[0])

export function buildTrace({ m, n, draws }) {
  const frames = []
  const returned = []
  let state = { total: m * n, mapping: new Map() }
  let flipped = []

  const push = fields => frames.push({
    total: state.total,
    mapping: sortedPairs(state.mapping),
    flipped: [...flipped].sort((a, b) => a - b),
    r: null,
    cell: null,
    op: -1,
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, message: `Start with ${m * n} unflipped cell${m * n === 1 ? '' : 's'} and an empty mapping.` })

  draws.forEach((draw, op) => {
    if (draw === 'reset') {
      state = { total: m * n, mapping: new Map() }
      flipped = []
      push({ phase: 'reset', activeLine: 9, op, message: `Reset: all ${m * n} cells are available again.` })
      return
    }
    const r = draw
    push({ phase: 'draw', activeLine: 3, op, r, message: `Draw r = ${r} from [0, ${state.total}).` })
    const next = flipStep(state, r)
    push({ phase: 'swap', activeLine: 4, op, r, message: `total ← ${next.total}, so the last unflipped slot is ${next.total}.` })
    const row = Math.floor(next.cell / n)
    const col = next.cell % n
    const source = state.mapping.has(r) ? `mapping[${r}] = ${state.mapping.get(r)}` : `slot ${r} is unmapped, so cell = ${r}`
    push({ phase: 'swap', activeLine: 5, op, r, cell: next.cell, message: `cell ← ${source}, giving cell ${next.cell}.` })
    const last = state.mapping.has(next.total) ? state.mapping.get(next.total) : next.total
    state = next
    push({ phase: 'swap', activeLine: 6, op, r, cell: next.cell, message: `mapping[${r}] ← ${last}, the entry from the last slot.` })
    flipped = [...flipped, next.cell]
    returned.push([row, col])
    push({ phase: 'return', activeLine: 7, op, r, cell: next.cell, message: `Return [${row}, ${col}] (cell ${next.cell}).` })
  })

  push({ phase: 'done', activeLine: 7, message: `Done. ${returned.length} flip${returned.length === 1 ? '' : 's'} returned.` })
  return { input: { m, n, draws }, result: returned, frames }
}

// Finds the draw index that makes flip() return the given cell, for the state reached by the draws so far.
// Used to turn authored cell lists into replayable draws.
export function drawsForCells(m, n, cells) {
  let state = { total: m * n, mapping: new Map() }
  const draws = []
  for (const [row, col] of cells) {
    const target = row * n + col
    let found = -1
    for (let r = 0; r < state.total; r++) {
      if (flipStep(state, r).cell === target) { found = r; break }
    }
    if (found < 0) throw new Error(`Cell [${row}, ${col}] cannot be returned at this point.`)
    draws.push(found)
    state = flipStep(state, found)
  }
  return draws
}

export const code = [
  'CONSTRUCTOR(m, n): total ← m × n; mapping ← empty map',
  'FUNCTION flip()',
  '  r ← random integer in [0, total)',
  '  total ← total - 1',
  '  cell ← mapping[r] if present, else r',
  '  mapping[r] ← mapping[total] if present, else total',
  '  RETURN [cell div n, cell mod n]',
  'FUNCTION reset()',
  '  total ← m × n; clear mapping',
]

export const python = `import random

class Solution:
    def __init__(self, m, n):
        self.rows = m
        self.cols = n
        self.total = m * n
        self.mapping = {}

    def flip(self, r=None):
        if r is None:
            r = random.randrange(self.total)
        self.total -= 1
        cell = self.mapping.get(r, r)
        self.mapping[r] = self.mapping.get(self.total, self.total)
        return [cell // self.cols, cell % self.cols]

    def reset(self):
        self.total = self.rows * self.cols
        self.mapping.clear()`

// Pseudocode line -> Python line. The `r` argument lets tests replay draws; without it, flip() draws at random.
export const pythonLineMap = { 1: 7, 2: 10, 3: 12, 4: 13, 5: 14, 6: 15, 7: 16, 8: 18, 9: 19 }
