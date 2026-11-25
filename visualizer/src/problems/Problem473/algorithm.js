// Backtracking: sticks are placed longest first onto four sides. Each side is filled up to the
// target length (total / 4). Two prunings keep the search small: an empty side is tried only once,
// and a stick that makes a side exceed the target is skipped.

export const phases = [
  { id: 'setup', label: 'Setup', description: 'Add up the sticks and remember the four empty sides.' },
  { id: 'reject', label: 'Reject early', description: 'A total that is not divisible by four, or a stick longer than one side, cannot make a square.' },
  { id: 'sorted', label: 'Sort', description: 'Place the longest sticks first, which makes conflicts show up sooner.' },
  { id: 'try', label: 'Place stick', description: 'Add the next stick to one side if that side stays within the target.' },
  { id: 'undo', label: 'Undo', description: 'The placement led to a dead end, so remove the stick and try the next side.' },
  { id: 'skip', label: 'Skip empty side', description: 'An empty side already failed for this stick, so the remaining empty sides would fail the same way.' },
  { id: 'success', label: 'Square', description: 'Every stick is placed and each side equals the target.' },
  { id: 'done', label: 'Complete', description: 'Return whether the sticks can form a square.' },
]

// Visual limit only: the solver itself is not capped at this length.
export const VISUAL_MAX_STICKS = 8

export function parseInput(text) {
  let sticks
  try {
    sticks = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of positive integers, for example [2,2,3,3,4,4,5,5].')
  }
  if (!Array.isArray(sticks) || sticks.length === 0) throw new Error('Enter a non-empty JSON array.')
  if (sticks.length > VISUAL_MAX_STICKS) throw new Error(`Visual limit: at most ${VISUAL_MAX_STICKS} sticks are drawn.`)
  sticks.forEach(value => {
    if (!Number.isInteger(value) || value < 1) throw new Error('Every stick length must be a positive integer.')
  })
  return sticks
}

export function buildTrace(input) {
  const frames = []
  const sides = [0, 0, 0, 0]
  let ordered = [...input]
  const total = input.reduce((sum, value) => sum + value, 0)
  const target = total / 4
  const push = fields => frames.push({
    sides: [...sides], ordered: [...ordered], target, k: null, side: null, stick: null, activeLine: 2, ...fields,
  })

  push({ phase: 'setup', message: `Total ${total}. ${total % 4 === 0 ? `Each side must be ${target}.` : 'Not divisible by four.'}` })
  if (total % 4 !== 0) {
    push({ phase: 'reject', activeLine: 3, message: `${total} is not divisible by 4, so no square is possible.` })
    push({ phase: 'done', activeLine: 16, message: 'Done: false.' })
    return { input, result: false, frames }
  }
  const longest = Math.max(...input)
  if (longest > target) {
    push({ phase: 'reject', activeLine: 5, message: `A stick of ${longest} is longer than one side (${target}).` })
    push({ phase: 'done', activeLine: 16, message: 'Done: false.' })
    return { input, result: false, frames }
  }
  ordered = [...input].sort((a, b) => b - a)
  push({ phase: 'sorted', activeLine: 6, message: `Sorted longest first: ${ordered.join(', ')}.` })

  function place(k) {
    if (k === ordered.length) {
      push({ phase: 'success', k, activeLine: 9, message: 'Every stick is placed and each side equals the target.' })
      return true
    }
    const stick = ordered[k]
    for (let side = 0; side < 4; side++) {
      if (sides[side] + stick <= target) {
        sides[side] += stick
        push({ phase: 'try', k, side, stick, activeLine: 12, message: `Put ${stick} on side ${side + 1}: ${sides[side]} of ${target}.` })
        if (place(k + 1)) return true
        sides[side] -= stick
        push({ phase: 'undo', k, side, stick, activeLine: 14, message: `Dead end: remove ${stick} from side ${side + 1}.` })
      }
      if (sides[side] === 0) {
        push({ phase: 'skip', k, side, stick, activeLine: 15, message: `Side ${side + 1} was empty and failed, so skip the other empty sides.` })
        break
      }
    }
    return false
  }

  const result = place(0)
  push({ phase: 'done', activeLine: 17, message: result ? 'Done: true, the sticks form a square.' : 'Done: false, no assignment works.' })
  return { input, result, frames }
}

export const code = [
  'FUNCTION makesSquare(sticks)',
  '  total ← sum(sticks)',
  '  IF total mod 4 ≠ 0 THEN RETURN false',
  '  target ← total / 4',
  '  IF max(sticks) > target THEN RETURN false',
  '  sort sticks in descending order',
  '  sides ← four sides, each 0',
  '  FUNCTION place(k)',
  '    IF k = length(sticks) THEN RETURN true',
  '    FOR side FROM 0 TO 3',
  '      IF sides[side] + sticks[k] ≤ target THEN',
  '        add sticks[k] to sides[side]',
  '        IF place(k+1) THEN RETURN true',
  '        remove sticks[k] from sides[side]',
  '      IF sides[side] = 0 THEN BREAK (an empty side already failed)',
  '    RETURN false',
  '  RETURN place(0)',
]

export const python = `def makes_square(sticks):
    total = sum(sticks)
    if total % 4 != 0:
        return False
    target = total // 4
    if max(sticks) > target:
        return False
    sticks = sorted(sticks, reverse=True)
    sides = [0, 0, 0, 0]
    def place(k):
        if k == len(sticks):
            return True
        for side in range(4):
            if sides[side] + sticks[k] <= target:
                sides[side] += sticks[k]
                if place(k + 1):
                    return True
                sides[side] -= sticks[k]
            if sides[side] == 0:
                break
        return False
    return place(0)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 11, 10: 13, 11: 14, 12: 15, 13: 16, 14: 18, 15: 19, 16: 21, 17: 22 }
