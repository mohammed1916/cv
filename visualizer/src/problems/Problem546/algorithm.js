// Interval DP with a counter. dp(i, j, k) is the best score for boxes[i..j] when k boxes
// of colour boxes[i] are already glued to the left of i (they were not removed yet).
// Taking the front group now scores (k+1)^2; merging with an equal box at m defers it.
//
// Official constraints (checked against the local statement archive): 1 <= boxes.length <= 100
// and 1 <= boxes[i] <= 100. The solver accepts the full range; the trace is limited to
// VISUAL_LIMIT boxes because the frame count grows with the number of (i, j, k) states.

export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the boxes and start dp over the whole row with k = 0.' },
  { id: 'enter', label: 'Enter dp(i, j, k)', description: 'Solve the sub-row boxes[i..j] with k identical boxes attached on the left.' },
  { id: 'memo_hit', label: 'Memo hit', description: 'This (i, j, k) was solved before, so reuse its stored score.' },
  { id: 'base', label: 'Empty range', description: 'An empty sub-row scores 0.' },
  { id: 'take', label: 'Remove front group', description: 'Remove the k+1 boxes of the front colour now, then solve the rest with k = 0.' },
  { id: 'split', label: 'Merge with match', description: 'Keep the front group and merge it with an equal box at m; the two halves are solved separately.' },
  { id: 'best', label: 'Store', description: 'Store the best score for this (i, j, k).' },
  { id: 'done', label: 'Complete', description: 'Return the maximum total points for the whole row.' },
]

export function parseInput(text) {
  const parts = String(text ?? '').split(/[,\s[\]]+/).filter(part => part !== '')
  if (parts.length === 0) throw new Error('Enter box colours, e.g. 1,3,2,2,2,3,4,3,1')
  const boxes = parts.map(Number)
  if (boxes.some(box => !Number.isInteger(box))) throw new Error('Colours must be whole numbers.')
  if (boxes.length > 100) throw new Error('The problem allows at most 100 boxes.')
  if (boxes.some(box => box < 1 || box > 100)) throw new Error('Colours must be between 1 and 100.')
  return boxes
}

// Unrestricted solver (no visual limit) with the same recurrence as the trace.
export function solveRemoveBoxes(boxes) {
  const memo = new Map()
  const dp = (i, j, k) => {
    if (i > j) return 0
    const key = `${i},${j},${k}`
    if (memo.has(key)) return memo.get(key)
    let best = (k + 1) * (k + 1) + dp(i + 1, j, 0)
    for (let m = i + 1; m <= j; m++) {
      if (boxes[m] === boxes[i]) best = Math.max(best, dp(i + 1, m - 1, 0) + dp(m, j, k + 1))
    }
    memo.set(key, best)
    return best
  }
  return dp(0, boxes.length - 1, 0)
}

export function buildTrace(boxes) {
  if (boxes.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit: ${VISUAL_LIMIT} boxes at most. The solver itself accepts up to 100.`)
  }
  const n = boxes.length
  const frames = []
  const memo = new Map()
  const solved = []
  const push = fields => frames.push({
    boxes: [...boxes], range: null, k: null, depth: 0, candidate: null,
    memoList: solved.slice(), memoHit: null, result: null, ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: `${n} boxes. dp(i, j, k) is the best score for boxes[i..j] with k boxes of colour boxes[i] attached on the left.` })

  const dp = (i, j, k, depth) => {
    if (i > j) {
      push({ phase: 'base', activeLine: 4, range: [i, j], k, depth, message: `dp(${i}, ${j}, ${k}): empty range, so 0 points.` })
      return 0
    }
    const key = `${i},${j},${k}`
    if (memo.has(key)) {
      push({ phase: 'memo_hit', activeLine: 5, range: [i, j], k, depth, memoHit: key, candidate: memo.get(key),
        message: `dp(${key}) was solved before: ${memo.get(key)} points. Reuse it.` })
      return memo.get(key)
    }
    push({ phase: 'enter', activeLine: 3, range: [i, j], k, depth,
      message: `dp(${key}): solve colours ${boxes.slice(i, j + 1).join(',')} with k=${k} attached.` })

    let best = (k + 1) * (k + 1) + dp(i + 1, j, 0, depth + 1)
    push({ phase: 'take', activeLine: 6, range: [i, j], k, depth, candidate: best,
      message: `Remove the ${k + 1} box(es) of colour ${boxes[i]} now: ${(k + 1) * (k + 1)} + dp(${i + 1}, ${j}, 0) gives ${best}.` })

    for (let m = i + 1; m <= j; m++) {
      if (boxes[m] !== boxes[i]) continue
      const left = dp(i + 1, m - 1, 0, depth + 1)
      const right = dp(m, j, k + 1, depth + 1)
      const value = left + right
      best = Math.max(best, value)
      push({ phase: 'split', activeLine: 9, range: [i, j], k, depth, candidate: best,
        message: `Match at m=${m} (colour ${boxes[m]}): dp(${i + 1}, ${m - 1}, 0) + dp(${m}, ${j}, ${k + 1}) = ${left} + ${right} = ${value}. Best ${best}.` })
    }

    memo.set(key, best)
    solved.push({ key, value: best })
    push({ phase: 'best', activeLine: 10, range: [i, j], k, depth, candidate: best,
      message: `Store dp(${key}) = ${best}.` })
    return best
  }

  const result = dp(0, n - 1, 0, 0)
  push({ phase: 'done', activeLine: 12, range: [0, n - 1], k: 0, depth: 0, result,
    message: `Done. Maximum total points: ${result}.` })
  return { input: boxes, result, frames }
}

export const code = [
  'FUNCTION removeBoxes(boxes)',
  '  n ← length(boxes); memo ← empty map keyed by (i, j, k)',
  '  FUNCTION dp(i, j, k)   // k boxes of colour boxes[i] are attached on the left',
  '    IF i > j THEN RETURN 0',
  '    IF (i, j, k) IN memo THEN RETURN memo[(i, j, k)]',
  '    best ← (k + 1)^2 + dp(i + 1, j, 0)',
  '    FOR m FROM i + 1 TO j',
  '      IF boxes[m] = boxes[i] THEN',
  '        best ← max(best, dp(i + 1, m - 1, 0) + dp(m, j, k + 1))',
  '    memo[(i, j, k)] ← best',
  '    RETURN best',
  '  RETURN dp(0, n - 1, 0)',
]

export const python = `def remove_boxes(boxes):
    n = len(boxes)
    memo = {}
    def dp(i, j, k):
        if i > j:
            return 0
        key = (i, j, k)
        if key in memo:
            return memo[key]
        best = (k + 1) * (k + 1) + dp(i + 1, j, 0)
        for m in range(i + 1, j + 1):
            if boxes[m] == boxes[i]:
                best = max(best, dp(i + 1, m - 1, 0) + dp(m, j, k + 1))
        memo[key] = best
        return best
    return dp(0, n - 1, 0)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 8, 6: 10, 7: 11, 8: 12, 9: 13, 10: 14, 11: 15, 12: 16 }
