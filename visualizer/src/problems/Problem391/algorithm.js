export const phases = [
  { id: 'init', label: 'Check input', description: 'An empty list cannot cover anything. Otherwise find the bounding box of all rectangles.' },
  { id: 'bounds', label: 'Bounding box', description: 'The smallest box that contains every rectangle is the target region.' },
  { id: 'area', label: 'Add area', description: 'Add each rectangle area to the running total. Tiles that exactly fill the region sum to its area.' },
  { id: 'corner', label: 'Toggle corners', description: 'Each rectangle corner is toggled in a set. Interior corners are shared by two tiles and cancel; a gap or overlap leaves an extra corner.' },
  { id: 'check_area', label: 'Compare area', description: 'The total tile area must equal the bounding-box area.' },
  { id: 'check_corners', label: 'Compare corners', description: 'Only the four outer corners of the bounding box may remain in the set.' },
  { id: 'done', label: 'Result', description: 'True only when both the area and the corner test pass.' },
]

// Official constraints (checked against the local cache, not copied here):
// 1 <= rectangles.length <= 2 * 10^4, each rectangle is [x1, y1, x2, y2] with x1 < x2 and y1 < y2,
// and every coordinate is between -10^5 and 10^5.
export const MAX_RECTANGLES = 20000
export const COORDINATE_LIMIT = 100000
// Visual limit only: the corner set is snapshotted in frames up to this many rectangles. The solver is unrestricted.
export const VISUAL_LIMIT = 64

export function parseInput(text) {
  let rectangles
  try {
    rectangles = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter the rectangles as a JSON array of [x1, y1, x2, y2] lists.')
  }
  if (!Array.isArray(rectangles)) throw new Error('Input must be an array of rectangles.')
  if (rectangles.length < 1 || rectangles.length > MAX_RECTANGLES) throw new Error(`Use between 1 and ${MAX_RECTANGLES} rectangles.`)
  rectangles.forEach((rect, index) => {
    if (!Array.isArray(rect) || rect.length !== 4 || !rect.every(Number.isInteger)) {
      throw new Error(`Rectangle ${index + 1} must have four integers [x1, y1, x2, y2].`)
    }
    const [x1, y1, x2, y2] = rect
    if (rect.some(value => Math.abs(value) > COORDINATE_LIMIT)) throw new Error(`Rectangle ${index + 1} has a coordinate outside ±${COORDINATE_LIMIT}.`)
    if (!(x1 < x2 && y1 < y2)) throw new Error(`Rectangle ${index + 1} needs x1 < x2 and y1 < y2.`)
  })
  return rectangles
}

export function buildTrace(rectangles) {
  const frames = []
  const explicit = rectangles.length <= VISUAL_LIMIT
  const corners = new Map()
  let areaSum = 0
  let box = null
  let expected = null
  let result = false
  const cornerSnapshot = () => explicit ? [...corners.values()].map(point => [...point]) : null
  const push = fields => frames.push({
    index: -1, rect: null, corner: null, added: null, expected, areaSum, box: box ? { ...box } : null,
    corners: cornerSnapshot(), result: null, ...fields,
  })

  if (rectangles.length === 0) {
    push({ phase: 'done', activeLine: 2, result: false, why: 'The list is empty, so there is no tile to cover anything. The check stops here and returns false.', message: 'No rectangles, so they cannot cover anything. Return false.' })
    return { input: rectangles, result: false, frames }
  }

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it for each rectangle, adding its area and toggling its corners, then compare the totals. There are ${rectangles.length} rectangle(s), so the list is not empty.`, message: `${rectangles.length} rectangle(s). None is empty.` })

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  for (const [x1, y1, x2, y2] of rectangles) {
    minX = Math.min(minX, x1); minY = Math.min(minY, y1)
    maxX = Math.max(maxX, x2); maxY = Math.max(maxY, y2)
  }
  box = { minX, minY, maxX, maxY }
  expected = (maxX - minX) * (maxY - minY)
  push({ phase: 'bounds', activeLine: 3, why: `The smallest box holding every rectangle runs x ${minX}..${maxX} and y ${minY}..${maxY}. Its area ${expected} is the target the tiles must fill exactly.`, message: `Bounding box: x ${minX}..${maxX}, y ${minY}..${maxY}, area ${expected}.` })

  const toggle = (x, y) => {
    const key = `${x},${y}`
    if (corners.has(key)) { corners.delete(key); return false }
    corners.set(key, [x, y])
    return true
  }

  rectangles.forEach((rect, index) => {
    const [x1, y1, x2, y2] = rect
    areaSum += (x2 - x1) * (y2 - y1)
    push({ phase: 'area', activeLine: 6, index, rect, why: `Rectangle ${index + 1} has width ${x2 - x1} and height ${y2 - y1}, so its area is ${(x2 - x1) * (y2 - y1)}. The running total becomes ${areaSum}.`, message: `Rectangle ${index + 1} adds area ${(x2 - x1) * (y2 - y1)}; total ${areaSum}.` })
    for (const [x, y] of [[x1, y1], [x2, y1], [x1, y2], [x2, y2]]) {
      const added = toggle(x, y)
      if (explicit) {
        push({ phase: 'corner', activeLine: 8, index, rect, corner: [x, y], added,
          why: added
            ? `Corner (${x}, ${y}) is not in the set yet, so it is added. A corner seen once so far may be an outer corner.`
            : `Corner (${x}, ${y}) is already in the set, so this second copy cancels it. That is what an interior shared corner does.`,
          message: `Corner (${x}, ${y}) ${added ? 'added' : 'removed'}; ${corners.size} corner(s) left.` })
      }
    }
  })

  const areaOk = areaSum === expected
  push({ phase: areaOk ? 'check_area' : 'done', activeLine: 9, result: areaOk ? null : false,
    compare: { left: { label: 'Total tile area', value: areaSum }, right: { label: 'Box area', value: expected }, op: areaOk ? '===' : '!==', verdict: areaOk ? 'Equal, so the tiles fill the box with no gap in area.' : 'Different, so there is a gap or an overlap.' },
    why: areaOk ? `The tiles total ${areaSum}, exactly the box area ${expected}, so the area test passes.` : `The tiles total ${areaSum} but the box is ${expected}. The check stops here because a gap or overlap already rules out an exact cover.`,
    message: areaOk ? `Total area ${areaSum} equals the box area ${expected}.` : `Total area ${areaSum} differs from the box area ${expected}. Return false.` })
  if (!areaOk) return { input: rectangles, result: false, frames }

  const outer = [[minX, minY], [maxX, minY], [minX, maxY], [maxX, maxY]]
  const cornersOk = corners.size === 4 && outer.every(([x, y]) => corners.has(`${x},${y}`))
  push({ phase: cornersOk ? 'check_corners' : 'done', activeLine: 10, result: cornersOk ? null : false,
    compare: { left: { label: 'Corners left', value: corners.size }, right: { label: 'Box corners', value: 4 }, op: cornersOk ? '===' : '!==', verdict: cornersOk ? 'Exactly four, and they are the box corners.' : 'Not the four box corners, so the check fails.' },
    why: cornersOk ? `${corners.size} corners remain and they are exactly the four box corners, so no interior corner is left over.` : `${corners.size} corner(s) remain. The check stops here because an interior corner left in the set means a gap or overlap.`,
    message: cornersOk ? 'Exactly the four box corners remain, so no gap or overlap.' : `${corners.size} corner(s) remain; a gap or overlap exists. Return false.` })
  result = cornersOk
  push({ phase: 'done', activeLine: 11, result, why: result ? 'Both tests passed, so the loop over rectangles has finished with an exact cover. Return true.' : 'The corner test failed, so the rectangles do not cover the box exactly. Return false.', message: result ? 'The rectangles cover the box exactly. Return true.' : 'Return false.' })
  return { input: rectangles, result, frames }
}

export const code = [
  'FUNCTION isRectangleCover(rectangles)',
  '  IF rectangles is empty THEN RETURN false',
  '  minX, minY, maxX, maxY ← bounding box of all rectangles',
  '  areaSum ← 0; corners ← empty set',
  '  FOR EACH [x1, y1, x2, y2] IN rectangles',
  '    areaSum ← areaSum + (x2 - x1) × (y2 - y1)',
  '    FOR EACH corner IN (x1,y1), (x2,y1), (x1,y2), (x2,y2)',
  '      IF corner is in corners THEN remove it ELSE add it',
  '  IF areaSum ≠ (maxX - minX) × (maxY - minY) THEN RETURN false',
  '  IF corners ≠ the four bounding-box corners THEN RETURN false',
  '  RETURN true',
]

export const python = `def is_rectangle_cover(rectangles):
    if not rectangles:
        return False
    min_x = min(r[0] for r in rectangles)
    min_y = min(r[1] for r in rectangles)
    max_x = max(r[2] for r in rectangles)
    max_y = max(r[3] for r in rectangles)
    area_sum = 0
    corners = set()
    for x1, y1, x2, y2 in rectangles:
        area_sum += (x2 - x1) * (y2 - y1)
        for corner in ((x1, y1), (x2, y1), (x1, y2), (x2, y2)):
            if corner in corners:
                corners.remove(corner)
            else:
                corners.add(corner)
    if area_sum != (max_x - min_x) * (max_y - min_y):
        return False
    outer = {(min_x, min_y), (max_x, min_y), (min_x, max_y), (max_x, max_y)}
    if corners != outer:
        return False
    return True`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 10, 6: 11, 7: 12, 8: 13, 9: 17, 10: 20, 11: 22 }
