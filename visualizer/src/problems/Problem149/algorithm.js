// For each anchor point, count later points by reduced direction. A bucket with c points plus the anchor gives c + 1.
// Official constraints: 1 <= points.length <= 300, coordinates in [-10^4, 10^4], points are unique.
// Visual limit (not a solver limit): at most 30 points, so the plot and the pairwise frames stay readable.
export const VISUAL_POINT_LIMIT = 30

export const phases = [
  { id: 'start', label: 'Start', description: 'Any one or two points lie on a common line, so start the best count at min(n, 2).' },
  { id: 'anchor', label: 'Choose anchor', description: 'Fix one point as the anchor and start an empty direction table for it.' },
  { id: 'pair', label: 'Pair with a later point', description: 'Look at the offset from the anchor to a later point. Only later points are counted, so each line is counted once.' },
  { id: 'direction', label: 'Reduce direction', description: 'Divide the offset by the gcd of its parts, then fix the sign, so parallel offsets get the same key.' },
  { id: 'count', label: 'Count and compare', description: 'Add one to that direction bucket. The anchor plus the bucket is a line with that many points.' },
  { id: 'done', label: 'Complete', description: 'Return the largest line count found over every anchor.' },
]

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b))

// Reduced direction of a nonzero offset, with a canonical sign, as a text key such as "2/1".
export function reduceDirection(dx, dy) {
  const g = gcd(Math.abs(dx), Math.abs(dy))
  let x = dx / g
  let y = dy / g
  if (x < 0 || (x === 0 && y < 0)) { x = -x; y = -y }
  return { key: `${x}/${y}`, gcd: g }
}

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of [x, y] pairs, such as [[1,1],[2,2]].')
  }
  const points = Array.isArray(parsed) ? parsed : parsed?.points
  if (!Array.isArray(points) || points.length < 1) throw new Error('points must be a list of at least one [x, y] pair.')
  if (points.length > VISUAL_POINT_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_POINT_LIMIT} points (the solver itself allows 300).`)
  if (!points.every(p => Array.isArray(p) && p.length === 2 && p.every(v => Number.isInteger(v) && Math.abs(v) <= 10000))) {
    throw new Error('Each point must be [x, y] with integer coordinates from -10000 to 10000.')
  }
  if (new Set(points.map(p => p.join(','))).size !== points.length) throw new Error('Points must be unique, as the problem requires.')
  return points
}

export function buildTrace(points) {
  const n = points.length
  const frames = []
  let best = Math.min(n, 2)
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, anchor: -1, other: -1, key: null, buckets: [], best, why: '', compare: null, ...extra,
  })

  snap('start', 2, `Start with best = min(${n}, 2) = ${best}.`, {
    why: `We do this step and repeat it until every one of the ${n} points has been used as an anchor. First, any two points make a line, so best starts at ${best}.`,
  })
  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i]
    const counts = new Map()
    snap('anchor', 4, `Anchor ${i} at (${x1}, ${y1}) with an empty direction table.`, { anchor: i,
      why: `Point ${i} at (${x1}, ${y1}) becomes the anchor. Its direction table is empty, so every later point starts a fresh bucket.` })
    for (let j = i + 1; j < n; j++) {
      const [x2, y2] = points[j]
      const rawDx = x2 - x1
      const rawDy = y2 - y1
      snap('pair', 6, `Offset from anchor ${i} to point ${j}: (${rawDx}, ${rawDy}).`, { anchor: i, other: j, rawDx, rawDy, buckets: [...counts].map(([key, count]) => ({ key, count })),
        why: `Point ${j} is at offset (${rawDx}, ${rawDy}) from anchor ${i}. Only later points are paired, so this line is counted once.` })
      const { key, gcd: g } = reduceDirection(rawDx, rawDy)
      snap('direction', 7, `Divide by gcd ${g} and fix the sign: direction ${key}.`, { anchor: i, other: j, key, rawDx, rawDy, buckets: [...counts].map(([k, count]) => ({ key: k, count })),
        why: `The gcd of |${rawDx}| and |${rawDy}| is ${g}, so the reduced direction is ${key}. Parallel offsets share this key.` })
      counts.set(key, (counts.get(key) ?? 0) + 1)
      const line = counts.get(key) + 1
      const bestBefore = best
      if (line > best) best = line
      snap('count', 9, `Bucket ${key} has ${counts.get(key)} later point(s), so this line has ${line} points${line === best ? ', the best so far' : ''}.`,
        { anchor: i, other: j, key, buckets: [...counts].map(([k, count]) => ({ key: k, count })),
          why: `Bucket ${key} now holds ${counts.get(key)} later point(s). With anchor ${i} that is a line of ${line} points, which is compared with the best so far.`,
          compare: { left: { label: 'Line points', value: line }, right: { label: 'Best so far', value: bestBefore }, op: line > bestBefore ? '>' : '<=', verdict: line > bestBefore ? 'Larger, so it becomes the best.' : 'Not larger, so the best stays.' } })
    }
  }
  snap('done', 10, `Largest line count over all anchors: ${best}.`, { best,
    why: `The loop stops here because every anchor has been checked. The largest line count found is ${best}, so that is the answer.` })
  return { input: points, result: best, frames }
}

export const code = [
  'FUNCTION maxPoints(points)',
  '  best ← min(length(points), 2)',
  '  FOR EACH anchor i IN points',
  '    counts ← empty map',
  '    FOR EACH later point j AFTER i',
  '      (dx, dy) ← points[j] − points[i]',
  '      key ← (dx, dy) divided by gcd, sign fixed',
  '      counts[key] ← counts[key] + 1',
  '      best ← max(best, counts[key] + 1)',
  '  RETURN best',
]

export const python = `from math import gcd

def max_points(points):
    n = len(points)
    best = min(n, 2)
    for i, (x1, y1) in enumerate(points):
        counts = {}
        for j in range(i + 1, n):
            x2, y2 = points[j]
            dx, dy = x2 - x1, y2 - y1
            g = gcd(abs(dx), abs(dy))
            dx, dy = dx // g, dy // g
            if dx < 0 or (dx == 0 and dy < 0):
                dx, dy = -dx, -dy
            key = (dx, dy)
            counts[key] = counts.get(key, 0) + 1
            best = max(best, counts[key] + 1)
    return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 5, 3: 6, 4: 7, 5: 8, 6: 10, 7: 12, 8: 16, 9: 17, 10: 18 }
