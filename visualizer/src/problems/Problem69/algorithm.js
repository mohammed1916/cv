// Binary search on the answer. The answer lies in [0, x], and for x >= 2 it is at most x / 2,
// so search [2, x // 2]. Each midpoint's square either matches x, is too small (move left
// up), or is too big (move right down). When the interval empties, `right` is the floor.
export const phases = [
  { id: 'early-return', label: 'Small x', description: 'For x below 2 the root is x itself.' },
  { id: 'init', label: 'Start', description: 'Search the integers from 2 up to x // 2.' },
  { id: 'while-check', label: 'Interval test', description: 'Keep searching while left is at most right.' },
  { id: 'calc-mid', label: 'Midpoint', description: 'Take the middle of the interval without overflow: left + (right - left) // 2.' },
  { id: 'calc-square', label: 'Square', description: 'Square the midpoint to compare it with x.' },
  { id: 'found', label: 'Exact root', description: 'The midpoint squared equals x, so it is the exact square root.' },
  { id: 'check-less', label: 'Too small?', description: 'The square is below x, so a larger answer may still fit.' },
  { id: 'update-left', label: 'Move left up', description: 'Discard the lower half: every integer up to mid is still a candidate.' },
  { id: 'check-greater', label: 'Too big?', description: 'The square is above x, so the answer is below mid.' },
  { id: 'update-right', label: 'Move right down', description: 'Discard the upper half: mid squared is already too large.' },
  { id: 'done', label: 'Floor', description: 'The interval is empty. The largest integer whose square is at most x is right.' },
]

// Official constraints: 0 <= x <= 2^31 - 1, given as an integer.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (!/^\d+$/.test(s)) throw new Error('Enter x as a non-negative whole number.')
  const x = Number(s)
  if (x > 2 ** 31 - 1) throw new Error('x must be at most 2^31 - 1 (2147483647).')
  return x
}

export function buildTrace(x) {
  const frames = []
  const tried = []
  const compareFor = fields => {
    const { phase, left: l, right: r, square, mid } = fields
    if (phase === 'while-check') return { left: { label: 'left', value: l }, right: { label: 'right', value: r }, op: '<=', verdict: 'Yes, so the interval is not empty.' }
    if (phase === 'found') return { left: { label: `${mid} squared`, value: square }, right: { label: 'x', value: x }, op: '=', verdict: 'Equal, so this midpoint is the root.' }
    if (phase === 'check-less') return { left: { label: `${mid} squared`, value: square }, right: { label: 'x', value: x }, op: '<', verdict: 'Smaller, so move left up.' }
    if (phase === 'check-greater') return { left: { label: `${mid} squared`, value: square }, right: { label: 'x', value: x }, op: '>', verdict: 'Larger, so move right down.' }
    return null
  }
  const push = fields => frames.push({
    why: null, left: null, right: null, mid: null, square: null, tried: [...tried], done: false, result: null, ...fields,
    compare: compareFor({ left: null, right: null, mid: null, square: null, ...fields }),
  })

  if (x < 2) {
    push({ phase: 'early-return', activeLine: 2, done: true, result: x, why: `${x} is below 2, and the square root of such a value is the value itself.`, message: `x = ${x} is below 2, so the root is ${x}.` })
    return { input: x, result: x, frames }
  }

  let left = 2
  let right = Math.floor(x / 2)
  push({ phase: 'init', activeLine: 3, left, right, why: `The candidates run from 2 up to ${right}, which is x // 2 for x = ${x}.`, message: `Search [${left}, ${right}] (right = x // 2 = ${right}).` })

  while (left <= right) {
    push({ phase: 'while-check', activeLine: 4, left, right, why: `${left} ≤ ${right} still leaves candidates, so another midpoint is needed.`, message: `${left} ≤ ${right}, so the interval is not empty.` })
    const mid = left + Math.floor((right - left) / 2)
    push({ phase: 'calc-mid', activeLine: 5, left, right, mid, why: `The midpoint ${mid} splits [${left}, ${right}] without overflow.`, message: `mid = ${left} + (${right} − ${left}) // 2 = ${mid}.` })
    const square = mid * mid
    tried.push(mid)
    push({ phase: 'calc-square', activeLine: 6, left, right, mid, square, why: `Squaring ${mid} gives ${square} to compare against ${x}.`, message: `square = ${mid} × ${mid} = ${square}.` })

    if (square === x) {
      push({ phase: 'found', activeLine: 7, left, right, mid, square, done: true, result: mid,
        why: `${mid} squared is exactly ${x}, so the search stops with ${mid}.`, message: `${mid}² = ${x} exactly, so the root is ${mid}.` })
      return { input: x, result: mid, frames }
    }
    if (square < x) {
      push({ phase: 'check-less', activeLine: 8, left, right, mid, square, why: `${square} is below ${x}, so ${mid} fits and larger candidates must be tried.`, message: `${square} < ${x}: the answer may be ${mid} or larger.` })
      left = mid + 1
      push({ phase: 'update-left', activeLine: 8, left, right, mid, square, why: `Moving left to ${left} drops candidates up to ${mid}, which all fit.`, message: `Set left = ${mid} + 1 = ${left}.` })
    } else {
      push({ phase: 'check-greater', activeLine: 9, left, right, mid, square, why: `${square} is above ${x}, so ${mid} and anything larger is too big.`, message: `${square} > ${x}: the answer is below ${mid}.` })
      right = mid - 1
      push({ phase: 'update-right', activeLine: 9, left, right, mid, square, why: `Moving right to ${right} drops ${mid} and larger candidates, which are all too big.`, message: `Set right = ${mid} − 1 = ${right}.` })
    }
  }

  push({ phase: 'done', activeLine: 10, left, right, done: true, result: right,
    why: `left ${left} passed right ${right}, so ${right} is the largest integer whose square fits.`, message: `left = ${left} > right = ${right}, so the floor of √${x} is ${right}.` })
  return { input: x, result: right, frames }
}

export const code = [
  'FUNCTION mySqrt(x)',
  '  IF x < 2 THEN RETURN x',
  '  left ← 2; right ← x div 2',
  '  WHILE left ≤ right',
  '    mid ← left + (right - left) div 2',
  '    square ← mid × mid',
  '    IF square = x THEN RETURN mid',
  '    ELSE IF square < x THEN left ← mid + 1',
  '    ELSE right ← mid - 1',
  '  RETURN right',
]

export const python = `class Solution:
    def mySqrt(self, x: int) -> int:
        if x < 2:
            return x
        left, right = 2, x // 2
        while left <= right:
            mid = left + (right - left) // 2
            square = mid * mid
            if square == x:
                return mid
            elif square < x:
                left = mid + 1
            else:
                right = mid - 1
        return right`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 11, 9: 13, 10: 15 }
