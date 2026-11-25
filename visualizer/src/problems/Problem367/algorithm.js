// Binary search on the candidate root: the midpoint is squared and compared with num.
// Official constraint (verified against the cached statement): 1 <= num <= 2^31 - 1.

export const phases = [
  { id: 'init', label: 'Start', description: 'Check the target num.' },
  { id: 'edge-case', label: 'Edge case', description: 'num = 1 is a perfect square (1 × 1), so return immediately.' },
  { id: 'setup', label: 'Set range', description: 'The root must lie in the inclusive range [1, num].' },
  { id: 'compute-mid', label: 'Compute mid', description: 'Take the midpoint of the current range.' },
  { id: 'compute-square', label: 'Square mid', description: 'Square the midpoint and compare the square with num.' },
  { id: 'search-right', label: 'Search right', description: 'mid² is below num, so the root is larger: raise left above mid.' },
  { id: 'search-left', label: 'Search left', description: 'mid² is above num, so the root is smaller: lower right below mid.' },
  { id: 'found', label: 'Found', description: 'mid² equals num, so return true.' },
  { id: 'done', label: 'Not found', description: 'The range became empty with no match, so return false.' },
]

// Official-constraint check: num must be an integer from 1 to 2^31 - 1.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter a whole number, for example 16.')
  const num = Number(raw)
  if (num < 1 || num > 2147483647) throw new Error('num must be between 1 and 2^31 - 1.')
  return num
}

export function buildTrace(num) {
  const frames = []
  const push = fields => frames.push({ num, left: null, right: null, mid: null, square: null, result: null, ...fields })

  push({ phase: 'init', activeLine: 1, message: `Check whether ${num} is a perfect square.` })

  if (num === 1) {
    push({ phase: 'edge-case', activeLine: 2, message: '1 = 1 × 1, so 1 is a perfect square.' })
    push({ phase: 'found', activeLine: 2, result: true, message: 'Return true.' })
    return { input: num, result: true, frames }
  }

  let left = 1
  let right = num
  push({ phase: 'setup', activeLine: 3, left, right, message: `Set left = 1 and right = ${num}.` })

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    push({ phase: 'compute-mid', activeLine: 5, left, right, mid, message: `mid = floor((${left} + ${right}) / 2) = ${mid}.` })

    const square = mid * mid
    push({ phase: 'compute-square', activeLine: 6, left, right, mid, square, message: `${mid} × ${mid} = ${square}, compared with ${num}.` })

    if (square === num) {
      push({ phase: 'found', activeLine: 7, left, right, mid, square, result: true, message: `${mid}² = ${num}, so return true.` })
      return { input: num, result: true, frames }
    }

    if (square < num) {
      push({ phase: 'search-right', activeLine: 8, left, right, mid, square, message: `${square} < ${num}: the root is larger, so left becomes ${mid + 1}.` })
      left = mid + 1
    } else {
      push({ phase: 'search-left', activeLine: 9, left, right, mid, square, message: `${square} > ${num}: the root is smaller, so right becomes ${mid - 1}.` })
      right = mid - 1
    }
  }

  push({ phase: 'done', activeLine: 10, left, right, result: false, message: `The range [${left}, ${right}] is empty, so ${num} is not a perfect square. Return false.` })
  return { input: num, result: false, frames }
}

export const code = [
  'FUNCTION isPerfectSquare(num)',
  '  IF num = 1 THEN RETURN true',
  '  left ← 1, right ← num',
  '  WHILE left ≤ right',
  '    mid ← floor((left + right) / 2)',
  '    square ← mid × mid',
  '    IF square = num THEN RETURN true',
  '    ELSE IF square < num THEN left ← mid + 1',
  '    ELSE right ← mid − 1',
  '  RETURN false',
]

export const python = `def isPerfectSquare(num):
    if num == 1:
        return True
    left, right = 1, num
    while left <= right:
        mid = (left + right) // 2
        square = mid * mid
        if square == num:
            return True
        elif square < num:
            left = mid + 1
        else:
            right = mid - 1
    return False`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 10, 9: 13, 10: 14 }
