export const phases = [
  { id: 'init', label: 'Start', description: 'Numbers 1..n are in a row. The head is the first survivor candidate, and the step is the gap between survivors.' },
  { id: 'check', label: 'Round', description: 'Each round removes every other number, starting from the left or from the right; the direction flips each round.' },
  { id: 'eliminate', label: 'Head moves', description: 'Removing from the left always removes the head; removing from the right removes the head only when an odd count remains.' },
  { id: 'round_end', label: 'Halve', description: 'Half of the numbers remain, the step doubles, and the direction flips.' },
  { id: 'complete', label: 'Complete', description: 'One number remains. The head is that survivor.' },
]

// Official constraint (checked against the local cache, not copied here): 1 <= n <= 10^9.
export const MAX_N = 1000000000
// Visual limit only: the explicit row of numbers is drawn up to this size. The solver is unrestricted.
export const VISUAL_LIMIT = 64

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a whole number.')
  const n = Number(raw)
  if (n < 1 || n > MAX_N) throw new Error(`n must be between 1 and ${MAX_N}.`)
  return n
}

// Remove every other number from the row. Left-to-right removes indices 0, 2, 4, ...;
// right-to-left removes the last index and every other one before it.
function eliminateRow(row, left) {
  const gone = new Set()
  if (left) for (let i = 0; i < row.length; i += 2) gone.add(i)
  else for (let i = row.length - 1; i >= 0; i -= 2) gone.add(i)
  return { removed: row.filter((_, i) => gone.has(i)), next: row.filter((_, i) => !gone.has(i)) }
}

export function buildTrace(n) {
  const frames = []
  let left = true
  let head = 1
  let step = 1
  let remaining = n
  const explicit = n <= VISUAL_LIMIT
  let row = explicit ? Array.from({ length: n }, (_, i) => i + 1) : null
  const push = fields => frames.push({
    round: 0, moved: null, removed: null, ...fields,
    left, head, step, remaining, row: row ? [...row] : null,
  })

  push({ phase: 'init', activeLine: 2, message: `Start with ${n} number(s). Head 1, step 1, eliminate from the left.` })

  let round = 0
  while (remaining > 1) {
    round++
    const direction = left ? 'left to right' : 'right to left'
    push({ phase: 'check', activeLine: 3, round, message: `Round ${round}: ${remaining} remain, eliminating ${direction}.` })

    const moved = left || remaining % 2 === 1
    let removed = null
    if (row) removed = eliminateRow(row, left).removed
    if (moved) head += step
    push({ phase: 'eliminate', activeLine: 4, round, moved, removed,
      message: moved ? `The head moves by ${step}; head is now ${head}.` : `The head stays at ${head} (even count from the right).` })

    if (row) row = eliminateRow(row, left).next
    step *= 2
    remaining = Math.floor(remaining / 2)
    left = !left
    push({ phase: 'round_end', activeLine: 7, round, moved, removed,
      message: `${remaining} remain. Step is now ${step}; next direction is ${left ? 'left to right' : 'right to left'}.` })
  }

  push({ phase: 'complete', activeLine: 8, message: `Done. The last remaining number is ${head}.` })
  return { input: n, result: head, frames }
}

export const code = [
  'FUNCTION lastRemaining(n)',
  '  left ← true; head ← 1; step ← 1; remaining ← n',
  '  WHILE remaining > 1 DO',
  '    IF left OR remaining is odd THEN head ← head + step',
  '    step ← step × 2',
  '    remaining ← floor(remaining / 2)',
  '    left ← NOT left',
  '  RETURN head',
]

export const python = `def last_remaining(n):
    left = True
    head = 1
    step = 1
    remaining = n
    while remaining > 1:
        if left or remaining % 2 == 1:
            head += step
        step *= 2
        remaining //= 2
        left = not left
    return head`

// Pseudocode line -> Python line, so each highlighted operation lines up.
export const pythonLineMap = { 1: 1, 2: 2, 3: 6, 4: 7, 5: 9, 6: 10, 7: 11, 8: 12 }
