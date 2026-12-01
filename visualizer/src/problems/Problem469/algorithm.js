// Convex Polygon: walk the vertices in boundary order; each vertex gives one turn (the cross product of
// the two edges that meet there). Zero turns (collinear edges) are skipped. The polygon is convex when
// every non-zero turn has the same sign.
// Input text: a JSON array of [x, y] integer pairs in boundary order, e.g. [[0,0],[4,0],[4,4]].
// UNVERIFIED: the official bounds on vertex count and coordinates, and whether the input is always a
// simple polygon. Only the structural rule above is taken from the remembered draft. The solver rejects
// only malformed input (fewer than 3 vertices, or non-integer coordinates).

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the vertices in boundary order and set the expected turn sign to unknown.' },
  { id: 'vertex', label: 'Vertex turn', description: 'Take the two edges that meet at a vertex and compute their cross product.' },
  { id: 'skip', label: 'Collinear', description: 'A zero cross product means the edges are collinear. That is not a turn, so skip it.' },
  { id: 'set', label: 'Set sign', description: 'The first real turn fixes the sign that every other turn must match.' },
  { id: 'match', label: 'Same sign', description: 'This turn agrees with the sign seen so far.' },
  { id: 'mismatch', label: 'Opposite turn', description: 'This turn is opposite to the earlier turns, so the polygon is not convex.' },
  { id: 'done', label: 'Convex', description: 'Every non-zero turn had the same sign, so the polygon is convex.' },
]

export function parseInput(text) {
  let points
  try {
    points = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the vertices as a JSON array of [x, y] pairs, for example [[0,0],[4,0],[4,4]].')
  }
  if (!Array.isArray(points) || points.length < 3) throw new Error('A polygon needs at least 3 vertices.')
  for (const pair of points) {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger)) {
      throw new Error('Each vertex must be an [x, y] pair of integers.')
    }
  }
  return points.map(([x, y]) => [x, y])
}

const sign = value => (value > 0 ? 1 : -1)

export function buildTrace(points) {
  const n = points.length
  const frames = []
  const copyPoints = () => points.map(([x, y]) => [x, y])
  const snapshot = fields => ({ ...fields, points: copyPoints(), expected: fields.expected ?? null })
  let expected = null

  frames.push(snapshot({ phase: 'start', activeLine: 2, vertex: null, cross: null, expected: null, result: null,
    why: `We do this step and repeat it at every vertex until the whole boundary has been walked. Each vertex gives one turn, and all real turns must point the same way. Here there are ${n} vertices and no turn sign is set yet.`,
    compare: null,
    message: `Read ${n} vertices in boundary order. The turn sign is not set yet.` }))

  for (let i = 0; i < n; i++) {
    const v = (i + 1) % n
    const [x0, y0] = points[i]
    const [x1, y1] = points[v]
    const [x2, y2] = points[(i + 2) % n]
    const cross = (x1 - x0) * (y2 - y1) - (y1 - y0) * (x2 - x1)
    frames.push(snapshot({ phase: 'vertex', activeLine: 4, vertex: v, prev: i, next: (i + 2) % n, cross, expected,
      result: null,
      why: `At vertex ${v}, the two edges meeting there give a cross product of ${cross}. The sign of this value is the direction of the turn.`,
      compare: { left: { label: 'Cross product', value: cross }, right: { label: 'Zero', value: 0 }, op: cross === 0 ? '=' : '≠', verdict: cross === 0 ? 'Zero means the edges are straight, so this is not a turn.' : 'Non-zero, so this vertex is a real turn.' },
      message: `Turn at vertex ${v}: cross product ${cross}.` }))
    if (cross === 0) {
      frames.push(snapshot({ phase: 'skip', activeLine: 5, vertex: v, cross, expected, result: null,
        why: `The cross product at vertex ${v} is 0, so the two edges are collinear. Skipping it keeps straight edges from breaking convexity.`,
        compare: null,
        message: `Vertex ${v} is collinear with its neighbours, so it is not a turn.` }))
      continue
    }
    if (expected === null) {
      expected = sign(cross)
      frames.push(snapshot({ phase: 'set', activeLine: 6, vertex: v, cross, expected, result: null,
        why: `This is the first real turn, with cross product ${cross}. Its sign ${expected > 0 ? '+' : '-'} becomes the direction every later turn must match.`,
        compare: null,
        message: `The first turn fixes the sign to ${expected > 0 ? '+' : '-'}.` }))
      continue
    }
    if (sign(cross) !== expected) {
      frames.push(snapshot({ phase: 'mismatch', activeLine: 7, vertex: v, cross, expected, result: false,
        why: `The check stops here because vertex ${v} turns ${sign(cross) > 0 ? 'left' : 'right'} while the earlier turns went the other way. A convex polygon turns one way only, so the answer is false.`,
        compare: { left: { label: 'Turn sign', value: sign(cross) > 0 ? '+' : '-' }, right: { label: 'Expected sign', value: expected > 0 ? '+' : '-' }, op: '≠', verdict: 'Opposite turn, so the polygon is not convex.' },
        message: `Vertex ${v} turns the other way, so the polygon is not convex.` }))
      return { input: points, result: false, frames }
    }
    frames.push(snapshot({ phase: 'match', activeLine: 7, vertex: v, cross, expected, result: null,
      why: `The turn at vertex ${v} has the sign ${sign(cross) > 0 ? '+' : '-'}, which matches the expected sign. This vertex does not break convexity, so the loop moves on.`,
      compare: { left: { label: 'Turn sign', value: sign(cross) > 0 ? '+' : '-' }, right: { label: 'Expected sign', value: expected > 0 ? '+' : '-' }, op: '=', verdict: 'Same direction, so this vertex is fine.' },
      message: `Vertex ${v} turns with the same sign.` }))
  }

  frames.push(snapshot({ phase: 'done', activeLine: 8, vertex: null, cross: null, expected, result: true,
    why: `The loop stops here because every vertex has been checked and no turn went the other way. The polygon is convex.`,
    compare: null,
    message: 'Every non-zero turn matched, so the polygon is convex.' }))
  return { input: points, result: true, frames }
}

export const code = [
  'FUNCTION isConvex(points)',
  '  n ← length(points), sign ← 0',
  '  FOR i FROM 0 TO n - 1',
  '    cross ← cross product of the edges meeting at vertex i+1 (indices mod n)',
  '    IF cross = 0 THEN CONTINUE',
  '    IF sign = 0 THEN sign ← sign of cross',
  '    ELSE IF sign of cross ≠ sign THEN RETURN false',
  '  RETURN true',
]

export const python = `def is_convex(points):
    n = len(points)
    sign = 0
    for i in range(n):
        (x0, y0) = points[i]
        (x1, y1) = points[(i + 1) % n]
        (x2, y2) = points[(i + 2) % n]
        cross = (x1 - x0) * (y2 - y1) - (y1 - y0) * (x2 - x1)
        if cross == 0:
            continue
        s = 1 if cross > 0 else -1
        if sign == 0:
            sign = s
        elif s != sign:
            return False
    return True`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 9, 6: 12, 7: 14, 8: 16 }
