// Line reflection: a vertical mirror exists when every point (x, y) has a partner (sum - x, y).
// The only candidate sum is min x + max x, because the outermost points must pair with each other.

export const phases = [
  { id: 'start', label: 'Start', description: 'An empty list is trivially reflected. Otherwise, read the points.' },
  { id: 'bounds', label: 'Min and max x', description: 'Find the smallest and largest x. Their sum fixes the mirror line.' },
  { id: 'index', label: 'Index points', description: 'Store every point in a set so a partner can be looked up in one step.' },
  { id: 'check', label: 'Check partner', description: 'Reflect the current point across the line and look for its partner.' },
  { id: 'found', label: 'Partner found', description: 'The reflected point is in the set, so this point is fine.' },
  { id: 'missing', label: 'No partner', description: 'The reflected point is absent, so no vertical line works.' },
  { id: 'done', label: 'Complete', description: 'Every point has a partner, so the answer is true.' },
]

// Visual parse format: "1,2; 9,2; 3,5". Official bounds for coordinates are not verified against
// local statement text (none is recovered for this problem). A 12-point cap is a visual limit.
const VISUAL_MAX = 12
const MAX_COORD = 10000

export function parseInput(text) {
  const body = String(text ?? '').trim()
  if (body === '') return []
  const points = body.split(';').map(part => part.trim()).filter(part => part !== '').map(pair => {
    const values = pair.split(',').map(token => token.trim())
    if (values.length !== 2 || !values.every(token => /^-?\d+$/.test(token))) {
      throw new Error(`Each point must be x,y with whole numbers; found "${pair}".`)
    }
    const [x, y] = values.map(Number)
    if (Math.abs(x) > MAX_COORD || Math.abs(y) > MAX_COORD) throw new Error(`Coordinates must be within ±${MAX_COORD}.`)
    return [x, y]
  })
  if (points.length > VISUAL_MAX) throw new Error(`At most ${VISUAL_MAX} points can be shown (visual limit).`)
  return points
}

// Narration: each frame's `why` is built from that frame's own values. The first frame opens with the idea line.
const WHY = {
  start: f => f.points.length === 0
    ? 'We do this step and repeat it until every point has a partner or one point has none. With no points nothing can fail, so the answer is true.'
    : `We do this step and repeat it until every point has a partner or one point has none. With ${f.points.length} points we first need the mirror line.`,
  bounds: f => `The outermost points must pair with each other, so the mirror sum is min x + max x = ${f.minX} + ${f.maxX} = ${f.sum}.`,
  index: f => `Storing the ${f.keys.length} distinct points lets each partner check be one set lookup instead of a scan.`,
  check: f => {
    const [x, y] = f.points[f.currentIdx]
    return `Point (${x}, ${y}) reflects across the line to x' = ${f.sum} - ${x} = ${f.partner[0]}, so its partner must be at (${f.partner[0]}, ${y}).`
  },
  found: f => `Partner (${f.partner[0]}, ${f.partner[1]}) is in the set, so this point is matched and the next point is checked.`,
  missing: f => `No point sits at (${f.partner[0]}, ${f.partner[1]}), so this point has no mirror image. The loop stops here and no vertical line works.`,
  done: f => `The loop stops here because every point has been matched, so the reflection line x = ${f.sum / 2} exists.`,
}
const explain = frame => ({ ...frame, why: (WHY[frame.phase] ?? (() => frame.message))(frame) })

export function buildTrace(points) {
  const frames = []
  const push = fields => frames.push(explain({
    points: points.map(p => [...p]),
    minX: null,
    maxX: null,
    sum: null,
    keys: [],
    currentIdx: -1,
    partner: null,
    valid: null,
    ...fields,
  }))

  if (points.length === 0) {
    push({ phase: 'start', activeLine: 2, valid: true, message: 'Empty points: valid reflection.' })
    push({ phase: 'done', activeLine: 10, valid: true, message: 'Done. Reflection exists.' })
    return { input: [], result: true, frames }
  }

  push({ phase: 'start', activeLine: 3, message: `${points.length} points. Read the x-coordinates.` })

  const xs = points.map(p => p[0])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const sum = minX + maxX
  push({ phase: 'bounds', activeLine: 5, minX, maxX, sum,
    message: `min x = ${minX}, max x = ${maxX}, so the mirror sum is ${sum} (line x = ${sum / 2}).` })

  const keys = points.map(([x, y]) => `${x},${y}`)
  const keySet = new Set(keys)
  push({ phase: 'index', activeLine: 6, minX, maxX, sum, keys: [...keySet],
    message: `Stored ${keySet.size} distinct points in a set.` })

  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i]
    const reflectedX = sum - x
    const found = keySet.has(`${reflectedX},${y}`)
    push({ phase: 'check', activeLine: 8, minX, maxX, sum, keys: [...keySet], currentIdx: i,
      partner: [reflectedX, y], message: `Point (${x}, ${y}) reflects to (${reflectedX}, ${y}).` })
    if (!found) {
      push({ phase: 'missing', activeLine: 9, minX, maxX, sum, keys: [...keySet], currentIdx: i,
        partner: [reflectedX, y], valid: false, message: `No point at (${reflectedX}, ${y}). Not reflected.` })
      return { input: points.map(p => [...p]), result: false, frames }
    }
    push({ phase: 'found', activeLine: 9, minX, maxX, sum, keys: [...keySet], currentIdx: i,
      partner: [reflectedX, y], message: `Partner (${reflectedX}, ${y}) exists.` })
  }

  push({ phase: 'done', activeLine: 10, minX, maxX, sum, keys: [...keySet], valid: true, message: 'Done. Every point has a partner: reflection exists.' })
  return { input: points.map(p => [...p]), result: true, frames }
}

export const code = [
  'FUNCTION isReflected(points)',
  '  IF points is empty THEN RETURN True',
  '  xs ← x-coordinates of points',
  '  min_x, max_x ← min(xs), max(xs)',
  '  sum_line ← min_x + max_x',
  '  point_set ← set(points)',
  '  FOR EACH (x, y) IN points',
  '    reflected_x ← sum_line − x',
  '    IF (reflected_x, y) NOT IN point_set THEN RETURN False',
  '  RETURN True',
]

export const python = `def isReflected(points):
    if not points:
        return True
    xs = [x for x, y in points]
    min_x, max_x = min(xs), max(xs)
    sum_line = min_x + max_x
    point_set = set(points)
    for x, y in points:
        reflected_x = sum_line - x
        if (reflected_x, y) not in point_set:
            return False
    return True`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 12 }
