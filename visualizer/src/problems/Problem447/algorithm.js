// Count ordered boomerangs (i, j, k): i is the pivot, j and k are distinct from each other and from i,
// and the squared distances |ij|^2 and |ik|^2 are equal. For each pivot, points are grouped by squared
// distance. A group of m points gives m * (m - 1) ordered pairs; adding a point to a group of size c
// adds 2c new ordered pairs, which is the form used here.

// Official constraints (checked against the local statement copy): 1 <= n <= 500, coordinates in [-10^4, 10^4], points unique.
const MAX_POINTS = 500
const MAX_COORDINATE = 10000

export const phases = [
  { id: 'start', label: 'Start', description: 'Start with zero boomerangs.' },
  { id: 'pivot', label: 'Choose pivot', description: 'Fix point i as the pivot and start an empty map from squared distance to how many points share it.' },
  { id: 'measure', label: 'Measure', description: 'Compute the squared distance from the pivot to another point j. Squared distances avoid square roots and stay exact.' },
  { id: 'count', label: 'Count pairs', description: 'Each earlier point in the same distance group pairs with j in two orders, so add twice the group size.' },
  { id: 'record', label: 'Record', description: 'Add j to its distance group so later points can pair with it.' },
  { id: 'done', label: 'Complete', description: 'Return the total number of ordered boomerangs.' },
]

export function parseInput(text) {
  let points
  try {
    points = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the points as a JSON array of [x, y] pairs, for example [[0,0],[1,0],[2,0]].')
  }
  if (!Array.isArray(points)) throw new Error('The input must be a JSON array of [x, y] pairs.')
  if (points.length < 1 || points.length > MAX_POINTS) throw new Error(`Use 1 to ${MAX_POINTS} points.`)
  const seen = new Set()
  points.forEach((point, index) => {
    if (!Array.isArray(point) || point.length !== 2 || !point.every(Number.isInteger)) {
      throw new Error(`Point ${index} must be an [x, y] pair of integers.`)
    }
    if (point.some(value => Math.abs(value) > MAX_COORDINATE)) throw new Error(`Point ${index} is outside the range -10000 to 10000.`)
    const key = point.join(',')
    if (seen.has(key)) throw new Error(`Point ${index} repeats an earlier point; the points must be unique.`)
    seen.add(key)
  })
  return points
}

const sq = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

export function buildTrace(points) {
  const frames = []
  let ans = 0
  const snap = fields => frames.push({ i: null, j: null, d: null, groups: [], ans, ...fields })

  snap({ why: `We do this step and repeat it until every point has been the pivot once. There are ${points.length} points, and the boomerang total starts at 0.`, phase: 'start', activeLine: 2, message: `${points.length} points. Start with 0 boomerangs.` })
  for (let i = 0; i < points.length; i++) {
    const groups = new Map()
    snap({ why: `Point ${i} at (${points[i]}) is the pivot. Its distance groups start empty, so no earlier point is recorded yet.`, phase: 'pivot', i, activeLine: 4, groups: [], message: `Pivot ${i} at (${points[i]}). Its distance map starts empty.` })
    for (let j = 0; j < points.length; j++) {
      if (j === i) continue
      const d = sq(points[i], points[j])
      snap({ why: `The squared distance from pivot ${i} to point ${j} is (${points[i][0] - points[j][0]})^2 + (${points[i][1] - points[j][1]})^2 = ${d}. Squares avoid square roots, so equal distances match exactly.`, phase: 'measure', i, j, d, groups: [...groups].map(([k, c]) => [k, c]), activeLine: 6, message: `Pivot ${i} to point ${j}: squared distance ${d}.` })
      const c = groups.get(d) ?? 0
      ans += 2 * c
      snap({ why: `${c === 0 ? `No earlier point is at squared distance ${d} from pivot ${i}, so point ${j} forms no boomerang yet.` : `${c} earlier point(s) share squared distance ${d} with pivot ${i}. Each pairs with point ${j} in two orders, adding ${2 * c}.`}`, compare: { left: { label: 'Earlier points at this distance', value: c }, right: { label: 'Needed', value: 1 }, op: c > 0 ? '>=' : '<', verdict: c > 0 ? 'So point j forms boomerangs.' : 'So nothing is added.' }, phase: 'count', i, j, d, groups: [...groups].map(([k, v]) => [k, v]), activeLine: 7,
        message: c === 0 ? 'No earlier point at this distance, so nothing new to count.' : `${c} earlier point(s) at distance ${d}: +${2 * c} ordered boomerangs.` })
      groups.set(d, c + 1)
      snap({ why: `Point ${j} joins distance group ${d}, which now holds ${c + 1} point(s). Later points at this distance will pair with it.`, phase: 'record', i, j, d, groups: [...groups].map(([k, v]) => [k, v]), activeLine: 8, message: `Record point ${j} in distance group ${d} (now ${c + 1}).` })
    }
  }
  snap({ why: `The loop stops here because every point has been the pivot and checked against all others. The total of ${ans} boomerangs is the answer.`, phase: 'done', activeLine: 9, message: `Done. ${ans} boomerangs.` })
  return { input: points, result: ans, frames }
}

export const code = [
  'FUNCTION numberOfBoomerangs(points)',
  '  ans ← 0',
  '  FOR EACH pivot i IN points',
  '    groups ← empty map (squared distance → count)',
  '    FOR EACH other point j ≠ i',
  '      d ← squared distance between points[i] and points[j]',
  '      ans ← ans + 2 × groups[d]',
  '      groups[d] ← groups[d] + 1',
  '  RETURN ans',
]

export const python = `def number_of_boomerangs(points):
    ans = 0
    for i, (px, py) in enumerate(points):
        groups = {}
        for j, (qx, qy) in enumerate(points):
            if i == j:
                continue
            d = (px - qx) ** 2 + (py - qy) ** 2
            ans += 2 * groups.get(d, 0)
            groups[d] = groups.get(d, 0) + 1
    return ans`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9, 8: 10, 9: 11 }
