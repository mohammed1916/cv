// Self crossing: a path of moves N, W, S, E, N, ... crosses itself when a new move meets an earlier one.
// The O(n) test checks three local patterns: the move touches or crosses the segment three back (case 1),
// touches the segment four back (case 2), or crosses the segment five back (case 3).

// Visual limit (not a solver limit): each frame stores the drawn path, so the workspace accepts at most
// this many moves. The official length and distance bounds have not been verified locally.
export const VISUAL_LIMIT = 40
const DIRS = [{ dx: 0, dy: 1 }, { dx: -1, dy: 0 }, { dx: 0, dy: -1 }, { dx: 1, dy: 0 }]
const DIR_NAMES = ['North', 'West', 'South', 'East']

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin at the origin with the first move. Fewer than four moves cannot cross yet.' },
  { id: 'move', label: 'Move', description: 'Draw the next move in the cycle North, West, South, East.' },
  { id: 'check', label: 'Check pattern', description: 'Compare the newest move with the earlier moves that can meet it.' },
  { id: 'crossing', label: 'Crossing', description: 'A pattern matched, so the path touches or crosses itself.' },
  { id: 'done', label: 'Complete', description: 'No pattern matched, so the path never crosses itself.' },
]

// Accepts a JSON array of positive integers, e.g. [2,1,1,2].
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch (error) {
    throw new Error(`Input must be a JSON array of integers: ${error.message}`)
  }
  if (!Array.isArray(value)) throw new Error('Input must be a JSON array of integers.')
  if (value.length === 0) throw new Error('Provide at least one distance.')
  if (!value.every(v => Number.isInteger(v) && v >= 1)) throw new Error('Every distance must be a positive integer.')
  if (value.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} moves in this view.`)
  return value
}

// Solver logic, not limited by the visual range.
export function isSelfCrossing(x) {
  const n = x.length
  for (let i = 3; i < n; i++) {
    if (x[i] >= x[i - 2] && x[i - 1] <= x[i - 3]) return true
    if (i >= 4 && x[i - 1] === x[i - 3] && x[i] + x[i - 4] >= x[i - 2]) return true
    if (i >= 5 && x[i - 2] >= x[i - 4] && x[i] + x[i - 4] >= x[i - 2] && x[i - 1] <= x[i - 3] && x[i - 1] + x[i - 5] >= x[i - 3]) return true
  }
  return false
}

// Vertices of the path: points[0] is the origin and points[k + 1] is the end of move k.
export function pathPoints(x, count = x.length + 1) {
  const points = [{ x: 0, y: 0 }]
  for (let i = 0; i < x.length && points.length < count; i++) {
    const d = DIRS[i % 4]
    const prev = points[points.length - 1]
    points.push({ x: prev.x + d.dx * x[i], y: prev.y + d.dy * x[i] })
  }
  return points
}

// Every move is axis-aligned, so the overlap of the two bounding boxes is exactly where the segments meet.
function meetingPoint(a1, a2, b1, b2) {
  const x0 = Math.max(Math.min(a1.x, a2.x), Math.min(b1.x, b2.x))
  const x1 = Math.min(Math.max(a1.x, a2.x), Math.max(b1.x, b2.x))
  const y0 = Math.max(Math.min(a1.y, a2.y), Math.min(b1.y, b2.y))
  const y1 = Math.min(Math.max(a1.y, a2.y), Math.max(b1.y, b2.y))
  if (x0 > x1 || y0 > y1) return null
  return { x: x0, y: y0 }
}

function firstMeeting(points, i) {
  for (const j of [i - 3, i - 4, i - 5]) {
    if (j < 0) continue
    const point = meetingPoint(points[i], points[i + 1], points[j], points[j + 1])
    if (point) return { with: j, point }
  }
  return null
}

export function buildTrace(x) {
  const n = x.length
  const full = pathPoints(x)
  const frames = []
  const push = fields => frames.push({ distances: x, ...fields })

  push({ phase: 'init', moveIndex: -1, points: pathPoints(x, 1), crossing: null, refIndices: [], activeLine: 2,
    why: 'We draw one move at a time and repeat, checking the newest move against a few earlier ones. We stop when a pattern meets, or when the moves run out.', compare: null,
    message: `Start at the origin with ${n} move(s). Fewer than four moves cannot cross yet.` })

  let crossed = false
  for (let i = 0; i < n && !crossed; i++) {
    const points = full.slice(0, i + 2)
    push({ phase: 'move', moveIndex: i, points, crossing: null, refIndices: [i], activeLine: 3,
      why: `Move ${i} travels ${x[i]} unit(s) ${DIR_NAMES[i % 4]}. The path turns left after each move, so the directions repeat every four moves.`, compare: null,
      message: `Move ${i}: travel ${x[i]} unit(s) ${DIR_NAMES[i % 4]}.` })
    if (i < 3) continue

    const c1 = x[i] >= x[i - 2] && x[i - 1] <= x[i - 3]
    push({ phase: 'check', moveIndex: i, points, crossing: null, refIndices: [i, i - 1, i - 2, i - 3], activeLine: 4,
      why: `Case 1 compares the newest move with the one three back. The path can cross if the newest move is at least x[${i - 2}] and the move before it is no longer than x[${i - 3}].`,
      compare: { left: { label: `x[${i}]`, value: x[i] }, right: { label: `x[${i - 2}]`, value: x[i - 2] }, op: x[i] >= x[i - 2] ? '>=' : '<', verdict: c1 ? 'Both halves hold, so case 1 matches.' : 'The pattern fails, so case 1 does not match.' },
      message: `Case 1: x[${i}]=${x[i]} >= x[${i - 2}]=${x[i - 2]} (${x[i] >= x[i - 2]}) and x[${i - 1}]=${x[i - 1]} <= x[${i - 3}]=${x[i - 3]} (${x[i - 1] <= x[i - 3]}) -> ${c1}.` })
    if (c1) {
      crossed = true
      const meet = firstMeeting(full, i)
      push({ phase: 'crossing', moveIndex: i, points,
        why: `The loop stops here because case 1 matched at move ${i}: the path meets an earlier move, so the answer is True.`,
        compare: { left: { label: `x[${i - 1}]`, value: x[i - 1] }, right: { label: `x[${i - 3}]`, value: x[i - 3] }, op: '<=', verdict: 'The move in between is short enough, so the path meets itself.' },
        crossing: { case: 1, point: meet?.point ?? null, with: meet?.with ?? null },
        refIndices: [i, i - 1, i - 2, i - 3], activeLine: 4, message: `Case 1 matched at move ${i}: the path crosses. Return True.` })
      break
    }

    if (i >= 4) {
      const c2 = x[i - 1] === x[i - 3] && x[i] + x[i - 4] >= x[i - 2]
      push({ phase: 'check', moveIndex: i, points, crossing: null, refIndices: [i, i - 1, i - 2, i - 3, i - 4], activeLine: 5,
        why: `Case 2 checks the pattern four back. The move three back must equal x[${i - 3}], and the newest move must reach x[${i - 2}].`,
        compare: { left: { label: `x[${i - 1}]`, value: x[i - 1] }, right: { label: `x[${i - 3}]`, value: x[i - 3] }, op: x[i - 1] === x[i - 3] ? '=' : '≠', verdict: c2 ? 'Equal, and the newest move reaches far enough, so case 2 matches.' : 'Case 2 does not match.' },
        message: `Case 2: x[${i - 1}]=${x[i - 1]} == x[${i - 3}]=${x[i - 3]} (${x[i - 1] === x[i - 3]}) and x[${i}]+x[${i - 4}]=${x[i] + x[i - 4]} >= x[${i - 2}]=${x[i - 2]} (${x[i] + x[i - 4] >= x[i - 2]}) -> ${c2}.` })
      if (c2) {
        crossed = true
        const meet = firstMeeting(full, i)
        push({ phase: 'crossing', moveIndex: i, points,
          why: `The loop stops here because case 2 matched at move ${i}: the newest move touches the move four back, so the path touches itself.`,
          compare: { left: { label: `x[${i}] + x[${i - 4}]`, value: x[i] + x[i - 4] }, right: { label: `x[${i - 2}]`, value: x[i - 2] }, op: '>=', verdict: 'The reach is at least x[i-2], so the move touches.' },
          crossing: { case: 2, point: meet?.point ?? null, with: meet?.with ?? null },
          refIndices: [i, i - 1, i - 2, i - 3, i - 4], activeLine: 5, message: `Case 2 matched at move ${i}: the path touches an earlier move. Return True.` })
        break
      }
    }

    if (i >= 5) {
      const c3 = x[i - 2] >= x[i - 4] && x[i] + x[i - 4] >= x[i - 2] && x[i - 1] <= x[i - 3] && x[i - 1] + x[i - 5] >= x[i - 3]
      push({ phase: 'check', moveIndex: i, points, crossing: null, refIndices: [i, i - 1, i - 2, i - 3, i - 4, i - 5], activeLine: 6,
        why: 'Case 3 checks the five-back pattern. Its four parts must hold together: the outer pair, the reach, the middle pair, and the inner reach.',
        compare: { left: { label: `x[${i - 2}]`, value: x[i - 2] }, right: { label: `x[${i - 4}]`, value: x[i - 4] }, op: x[i - 2] >= x[i - 4] ? '>=' : '<', verdict: c3 ? 'All four parts hold, so case 3 matches.' : 'Not all four parts hold, so case 3 does not match.' },
        message: `Case 3: x[${i - 2}]>=x[${i - 4}] (${x[i - 2] >= x[i - 4]}), x[${i}]+x[${i - 4}]>=x[${i - 2}] (${x[i] + x[i - 4] >= x[i - 2]}), x[${i - 1}]<=x[${i - 3}] (${x[i - 1] <= x[i - 3]}), x[${i - 1}]+x[${i - 5}]>=x[${i - 3}] (${x[i - 1] + x[i - 5] >= x[i - 3]}) -> ${c3}.` })
      if (c3) {
        crossed = true
        const meet = firstMeeting(full, i)
        push({ phase: 'crossing', moveIndex: i, points,
          why: `The loop stops here because case 3 matched at move ${i}: the path meets the move five back, so it is not simple.`,
          compare: { left: { label: `x[${i - 1}]`, value: x[i - 1] }, right: { label: `x[${i - 3}]`, value: x[i - 3] }, op: '<=', verdict: 'The middle move is short enough to reach the early path.' },
          crossing: { case: 3, point: meet?.point ?? null, with: meet?.with ?? null },
          refIndices: [i, i - 1, i - 2, i - 3, i - 4, i - 5], activeLine: 6, message: `Case 3 matched at move ${i}: the path crosses an earlier move. Return True.` })
        break
      }
    }
  }
  if (!crossed) {
    push({ phase: 'done', moveIndex: n - 1, points: full, crossing: null, refIndices: [], activeLine: 7,
      why: 'The moves ran out with no pattern matched, so the path never touches itself. Return False.', compare: null,
      message: 'No pattern matched, so the path never crosses itself. Return False.' })
  }
  return { input: x, result: crossed, frames }
}

export const code = [
  'FUNCTION isSelfCrossing(x)',
  '  n ← length(x)',
  '  FOR i FROM 3 TO n - 1',
  '    IF x[i] ≥ x[i-2] AND x[i-1] ≤ x[i-3] THEN RETURN True',
  '    IF i ≥ 4 AND x[i-1] = x[i-3] AND x[i] + x[i-4] ≥ x[i-2] THEN RETURN True',
  '    IF i ≥ 5 AND x[i-2] ≥ x[i-4] AND x[i] + x[i-4] ≥ x[i-2] AND x[i-1] ≤ x[i-3] AND x[i-1] + x[i-5] ≥ x[i-3] THEN RETURN True',
  '  RETURN False',
]

export const python = `def is_self_crossing(x):
    n = len(x)
    for i in range(3, n):
        if x[i] >= x[i-2] and x[i-1] <= x[i-3]:
            return True
        if i >= 4 and x[i-1] == x[i-3] and x[i] + x[i-4] >= x[i-2]:
            return True
        if i >= 5 and x[i-2] >= x[i-4] and x[i] + x[i-4] >= x[i-2] and x[i-1] <= x[i-3] and x[i-1] + x[i-5] >= x[i-3]:
            return True
    return False`

// Pseudocode line -> Python line. Pseudocode line 4 is the first case's IF.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8, 7: 10 }
