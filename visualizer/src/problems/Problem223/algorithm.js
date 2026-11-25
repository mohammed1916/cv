// Inclusion-exclusion: total = area(A) + area(B) - area(A ∩ B).
// Overlap widths and heights are clamped at 0, so touching or disjoint rectangles overlap by 0.
// Official constraints (verified against local-reference/leetcode/raw/rectangle-area.json):
// -10^4 <= ax1 <= ax2 <= 10^4, -10^4 <= ay1 <= ay2 <= 10^4, the same for B.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read both rectangles by their bottom-left and top-right corners.' },
  { id: 'area_a', label: 'Area of A', description: 'Multiply the width and height of rectangle A.' },
  { id: 'area_b', label: 'Area of B', description: 'Multiply the width and height of rectangle B.' },
  { id: 'overlap_w', label: 'Overlap width', description: 'Right edge minimum minus left edge maximum. Negative means no horizontal overlap.' },
  { id: 'overlap_h', label: 'Overlap height', description: 'Top edge minimum minus bottom edge maximum. Negative means no vertical overlap.' },
  { id: 'overlap', label: 'Overlap area', description: 'Clamp both extents at 0 and multiply them. Touching edges give 0.' },
  { id: 'combine', label: 'Combine', description: 'Add both areas and subtract the overlap once so it is not counted twice.' },
  { id: 'done', label: 'Complete', description: 'Return the total area covered by the two rectangles.' },
]

const FIELDS = ['ax1', 'ay1', 'ax2', 'ay2', 'bx1', 'by1', 'bx2', 'by2']

// Input text: eight integers in the order ax1 ay1 ax2 ay2 bx1 by1 bx2 by2 (commas or spaces).
export function parseInput(text) {
  const parts = String(text ?? '').trim().split(/[\s,]+/).filter(Boolean)
  if (parts.length !== 8) throw new Error('Enter eight integers: ax1 ay1 ax2 ay2 bx1 by1 bx2 by2.')
  const vals = {}
  FIELDS.forEach((field, index) => {
    if (!/^-?\d+$/.test(parts[index])) throw new Error(`${field} must be an integer.`)
    const value = Number(parts[index])
    if (Math.abs(value) > 10000) throw new Error(`${field} must be between -10^4 and 10^4.`)
    vals[field] = value
  })
  if (vals.ax2 < vals.ax1 || vals.ay2 < vals.ay1) throw new Error('Rectangle A needs ax2 >= ax1 and ay2 >= ay1.')
  if (vals.bx2 < vals.bx1 || vals.by2 < vals.by1) throw new Error('Rectangle B needs bx2 >= bx1 and by2 >= by1.')
  return vals
}

export function buildTrace(vals) {
  const { ax1, ay1, ax2, ay2, bx1, by1, bx2, by2 } = vals
  const frames = []
  const push = fields => frames.push({ rects: { ...vals }, areaA: null, areaB: null, ow: null, oh: null, overlap: null, overlapRect: null, result: null, ...fields })

  push({ phase: 'init', activeLine: 1,
    message: `A = (${ax1},${ay1})–(${ax2},${ay2}), B = (${bx1},${by1})–(${bx2},${by2}). Total = A + B − overlap.` })

  const areaA = (ax2 - ax1) * (ay2 - ay1)
  push({ phase: 'area_a', activeLine: 2, areaA, message: `area A = (${ax2} − ${ax1}) × (${ay2} − ${ay1}) = ${areaA}.` })

  const areaB = (bx2 - bx1) * (by2 - by1)
  push({ phase: 'area_b', activeLine: 3, areaA, areaB, message: `area B = (${bx2} − ${bx1}) × (${by2} − ${by1}) = ${areaB}.` })

  const ow = Math.min(ax2, bx2) - Math.max(ax1, bx1)
  push({ phase: 'overlap_w', activeLine: 4, areaA, areaB, ow,
    message: `overlap width = min(${ax2}, ${bx2}) − max(${ax1}, ${bx1}) = ${ow}${ow <= 0 ? ' (no horizontal overlap)' : ''}.` })

  const oh = Math.min(ay2, by2) - Math.max(ay1, by1)
  push({ phase: 'overlap_h', activeLine: 5, areaA, areaB, ow, oh,
    message: `overlap height = min(${ay2}, ${by2}) − max(${ay1}, ${by1}) = ${oh}${oh <= 0 ? ' (no vertical overlap)' : ''}.` })

  const overlap = Math.max(ow, 0) * Math.max(oh, 0)
  const overlapRect = overlap > 0
    ? { x1: Math.max(ax1, bx1), y1: Math.max(ay1, by1), x2: Math.min(ax2, bx2), y2: Math.min(ay2, by2) }
    : null
  push({ phase: 'overlap', activeLine: 6, areaA, areaB, ow, oh, overlap, overlapRect,
    message: `overlap = max(${ow}, 0) × max(${oh}, 0) = ${overlap}.` })

  const result = areaA + areaB - overlap
  push({ phase: 'combine', activeLine: 7, areaA, areaB, ow, oh, overlap, overlapRect, result,
    message: `total = ${areaA} + ${areaB} − ${overlap} = ${result}.` })
  push({ phase: 'done', activeLine: 7, areaA, areaB, ow, oh, overlap, overlapRect, result,
    message: `Total area covered by both rectangles is ${result}.` })
  return { input: { ...vals }, result, frames }
}

export const code = [
  'FUNCTION computeArea(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2)',
  '  areaA ← (ax2 − ax1) × (ay2 − ay1)',
  '  areaB ← (bx2 − bx1) × (by2 − by1)',
  '  overlapW ← min(ax2, bx2) − max(ax1, bx1)',
  '  overlapH ← min(ay2, by2) − max(ay1, by1)',
  '  overlap ← max(overlapW, 0) × max(overlapH, 0)',
  '  RETURN areaA + areaB − overlap',
]

export const python = `def compute_area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2):
    area_a = (ax2 - ax1) * (ay2 - ay1)
    area_b = (bx2 - bx1) * (by2 - by1)
    overlap_w = min(ax2, bx2) - max(ax1, bx1)
    overlap_h = min(ay2, by2) - max(ay1, by1)
    overlap = max(overlap_w, 0) * max(overlap_h, 0)
    return area_a + area_b - overlap`

// Pseudocode line -> Python line (same order, one line each).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
