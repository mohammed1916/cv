// Pick a rectangle with probability proportional to its lattice-point count, using prefix sums and
// binary search, then pick a uniform lattice point inside it by mapping an offset to (x, y).

// Visual limits (labelled): the grid draws every lattice point, so the trace accepts at most 8 rectangles
// with at most 400 lattice points in total. The official range allows up to 100 rectangles.
export const VISUAL_LIMIT_RECTS = 8
export const VISUAL_LIMIT_POINTS = 400
// The trace draws a fixed sequence of random picks from a seeded generator so it is reproducible.
export const DRAWS = 4
const SEED = 497

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with no rectangles counted and a running total of zero.' },
  { id: 'build', label: 'Build prefix sums', description: 'Count the lattice points in each rectangle and store the running total.' },
  { id: 'draw', label: 'Draw k', description: 'Pick a random index k in [0, total). Every lattice point has the same chance.' },
  { id: 'search', label: 'Find rectangle', description: 'Binary search the prefix sums for the first rectangle whose total is greater than k.' },
  { id: 'offset', label: 'Offset inside', description: 'Subtract the earlier rectangles\' points from k, then split the offset into a column and a row.' },
  { id: 'result', label: 'Point', description: 'Return the chosen lattice point.' },
  { id: 'done', label: 'Complete', description: 'Every requested pick has been drawn.' },
]

// Official constraints: 1 <= rects.length <= 100; each rect is [x1, y1, x2, y2] with x1 < x2 and y1 < y2
// (coordinates in [-1e9, 1e9], width and height at most 2000); rectangles do not overlap.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"rects":[[0,0,2,1]]}.')
  }
  const rects = data?.rects
  if (!Array.isArray(rects) || rects.length < 1 || rects.length > 100) throw new Error('rects must hold between 1 and 100 rectangles.')
  for (const rect of rects) {
    if (!Array.isArray(rect) || rect.length !== 4 || !rect.every(Number.isInteger)) throw new Error('Each rectangle must be four integers [x1, y1, x2, y2].')
    const [x1, y1, x2, y2] = rect
    if (!(x1 < x2) || !(y1 < y2)) throw new Error('Each rectangle needs x1 < x2 and y1 < y2.')
    if (x1 < -1e9 || x2 > 1e9 || y1 < -1e9 || y2 > 1e9) throw new Error('Coordinates must lie in [-1e9, 1e9].')
    if (x2 - x1 > 2000 || y2 - y1 > 2000) throw new Error('Width and height must be at most 2000.')
  }
  for (let i = 0; i < rects.length; i++) {
    for (let j = i + 1; j < rects.length; j++) {
      if (overlaps(rects[i], rects[j])) throw new Error('Rectangles must not overlap.')
    }
  }
  return { rects }
}

// Two closed lattice rectangles overlap when they share at least one integer point.
function overlaps(a, b) {
  return a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3]
}

// Lattice points in a rectangle, counting the border: (x2 - x1 + 1) * (y2 - y1 + 1).
export function pointCount([x1, y1, x2, y2]) {
  return (x2 - x1 + 1) * (y2 - y1 + 1)
}

export function mulberry32(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// First index whose prefix sum is greater than k (binary search over the prefix sums).
export function locate(prefix, k) {
  let low = 0
  let high = prefix.length - 1
  while (low < high) {
    const mid = (low + high) >> 1
    if (prefix[mid] > k) high = mid
    else low = mid + 1
  }
  return low
}

export function pickAt(rects, prefix, k) {
  const r = locate(prefix, k)
  const [x1, y1] = rects[r]
  const base = r > 0 ? prefix[r - 1] : 0
  const offset = k - base
  const width = rects[r][2] - x1 + 1
  return { r, base, offset, width, point: [x1 + (offset % width), y1 + Math.floor(offset / width)] }
}

export function buildTrace({ rects }) {
  if (rects.length > VISUAL_LIMIT_RECTS) {
    throw new Error(`Visual trace limit is ${VISUAL_LIMIT_RECTS} rectangles; the solver itself accepts up to 100.`)
  }
  const totalPoints = rects.reduce((sum, rect) => sum + pointCount(rect), 0)
  if (totalPoints > VISUAL_LIMIT_POINTS) {
    throw new Error(`Visual trace limit is ${VISUAL_LIMIT_POINTS} lattice points in total so the grid stays readable.`)
  }
  const frames = []
  const prefix = []
  let total = 0
  const points = []
  const push = fields => frames.push({ r: null, k: null, base: null, offset: null, width: null, point: null, activeRect: null,
    ...fields, prefix: [...prefix], total, points: points.map(p => [...p]) })

  push({ phase: 'start', activeLine: 2, why: `We do this step and repeat it until every one of the ${DRAWS} picks is drawn. First the total is 0, because no rectangle has been counted yet.`, message: `Start with ${rects.length} rectangle${rects.length === 1 ? '' : 's'} and a total of 0.` })
  rects.forEach((rect, index) => {
    const [x1, y1, x2, y2] = rect
    const count = pointCount(rect)
    total += count
    push({ phase: 'build', activeLine: 4, activeRect: index, why: `Rectangle ${index} spans x from ${x1} to ${x2} and y from ${y1} to ${y2}, so it holds (${x2 - x1 + 1}) × (${y2 - y1 + 1}) = ${count} lattice points. The border counts too.`, message: `Rectangle ${index} has ${count} lattice points.` })
    prefix.push(total)
    push({ phase: 'build', activeLine: 5, activeRect: index, why: `Adding ${count} points to the running total gives ${total}. Storing it as prefix ${index} means every point up to and including rectangle ${index} is counted.`, message: `Prefix sum ${index} is ${total}.` })
  })
  push({ phase: 'build', activeLine: 3, why: `The build loop stops here because every rectangle has been counted. The last prefix sum, ${total}, is the number of lattice points, so each pick draws an index from [0, ${total}).`, message: `Build finished. Total ${total} points.` })

  const random = mulberry32(SEED)
  for (let draw = 1; draw <= DRAWS; draw++) {
    const k = Math.floor(random() * total)
    push({ phase: 'draw', activeLine: 12, k, why: `Pick ${draw} needs one random index. Each lattice point owns exactly one index in [0, ${total}), so drawing k = ${k} gives every point the same chance.`, message: `Pick ${draw}: random k = ${k}, from [0, ${total}).` })
    const located = pickAt(rects, prefix, k)
    push({ phase: 'search', activeLine: 7, k, r: located.r, activeRect: located.r,
      why: `Binary search finds the first prefix sum greater than k. Rectangle ${located.r} has prefix ${prefix[located.r]}, which is the first one above k = ${k}, so the point lies inside it.`,
      compare: { left: { label: 'Prefix sum', value: prefix[located.r] }, right: { label: 'k', value: k }, op: '>', verdict: 'The first prefix above k is the rectangle that holds the point.' },
      message: `Binary search: rectangle ${located.r} is the first whose prefix sum ${prefix[located.r]} is greater than ${k}.` })
    push({ phase: 'offset', activeLine: 8, k, r: located.r, activeRect: located.r, base: located.base, offset: located.offset,
      why: `The earlier rectangles hold ${located.base} points, so the offset inside rectangle ${located.r} is ${k} − ${located.base} = ${located.offset}. It counts points from the rectangle's first corner.`,
      message: `Offset ${located.offset} = ${k} − ${located.base} inside rectangle ${located.r}.` })
    push({ phase: 'offset', activeLine: 9, k, r: located.r, activeRect: located.r, base: located.base, offset: located.offset, width: located.width,
      why: `The rectangle is ${located.width} points wide, so offset ${located.offset} splits into column ${located.offset % located.width} and row ${Math.floor(located.offset / located.width)}. Filling row by row keeps the mapping one-to-one.`,
      message: `Rectangle width ${located.width}: column ${located.offset % located.width}, row ${Math.floor(located.offset / located.width)}.` })
    points.push(located.point)
    push({ phase: 'result', activeLine: 10, k, r: located.r, activeRect: located.r, base: located.base, offset: located.offset,
      width: located.width, point: located.point,
      why: `The point is (${located.point[0]}, ${located.point[1]}). Adding the rectangle's x1 and y1 back to the column and row gives the real lattice point.`,
      message: `Pick ${draw} returns (${located.point[0]}, ${located.point[1]}).` })
  }
  push({ phase: 'done', activeLine: 12, why: `The loop stops here because all ${DRAWS} picks have been drawn. Each returned point came from a random index, so every lattice point in the union is equally likely.`, message: `Done. ${DRAWS} points drawn; each lattice point is equally likely.` })
  return { input: { rects }, result: points, frames }
}

export const code = [
  'FUNCTION Solution(rects)',
  '  prefix ← empty list;  total ← 0',
  '  FOR EACH rect = [x1, y1, x2, y2] IN rects',
  '    total ← total + (x2 − x1 + 1) × (y2 − y1 + 1)',
  '    APPEND total TO prefix',
  'FUNCTION pickAt(k)',
  '  r ← first index with prefix[r] > k   (binary search)',
  '  offset ← k − (prefix[r − 1] or 0)',
  '  width ← x2 − x1 + 1 of rectangle r',
  '  RETURN [x1 + offset MOD width, y1 + offset DIV width]',
  'FUNCTION pick()',
  '  RETURN pickAt(random integer in [0, total))',
]

export const python = `import bisect, random
class Solution:
    def __init__(self, rects):
        self.rects = rects
        self.prefix = []
        total = 0
        for x1, y1, x2, y2 in rects:
            total += (x2 - x1 + 1) * (y2 - y1 + 1)
            self.prefix.append(total)
        self.total = total
    def pick_at(self, k):
        r = bisect.bisect_right(self.prefix, k)
        x1, y1, x2, y2 = self.rects[r]
        offset = k - (self.prefix[r - 1] if r > 0 else 0)
        width = x2 - x1 + 1
        return [x1 + offset % width, y1 + offset // width]
    def pick(self):
        return self.pick_at(random.randrange(self.total))`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 5, 3: 7, 4: 8, 5: 9, 6: 11, 7: 12, 8: 14, 9: 15, 10: 16, 11: 17, 12: 18 }
