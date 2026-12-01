export function parseInput(text) {
  const data = JSON.parse(text)
  const { rec1, rec2 } = data ?? {}
  const ok = r => Array.isArray(r) && r.length === 4 && r.every(v => Number.isInteger(v) && v >= -1000 && v <= 1000) && r[0] < r[2] && r[1] < r[3]
  if (!ok(rec1) || !ok(rec2)) throw new Error('Each rectangle is [x1, y1, x2, y2] with x1 < x2 and y1 < y2, coordinates from -1,000 to 1,000.')
  return { rec1, rec2 }
}

const JS_LINES = [
  'function isRectangleOverlap(rec1, rec2) {',
  '  const [ax1, ay1, ax2, ay2] = rec1',
  '  const [bx1, by1, bx2, by2] = rec2',
  '  // Overlap needs a positive width and height: each rectangle starts before the other ends.',
  '  const overlapX = ax1 < bx2 && bx1 < ax2',
  '  const overlapY = ay1 < by2 && by1 < ay2',
  '  return overlapX && overlapY // touching edges do not count as overlap',
  '}',
]
const PY_LINES = [
  'def is_rectangle_overlap(rec1, rec2):',
  '    ax1, ay1, ax2, ay2 = rec1',
  '    bx1, by1, bx2, by2 = rec2',
  '    overlap_x = ax1 < bx2 and bx1 < ax2',
  '    overlap_y = ay1 < by2 and by1 < ay2',
  '    return overlap_x and overlap_y',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// Two axis-aligned rectangles overlap when their x-ranges overlap and their y-ranges overlap, with strict inequalities.
export function buildTrace({ rec1, rec2 }) {
  const [ax1, ay1, ax2, ay2] = rec1
  const [bx1, by1, bx2, by2] = rec2
  const overlapX = ax1 < bx2 && bx1 < ax2
  const overlapY = ay1 < by2 && by1 < ay2
  const result = overlapX && overlapY
  // The shared part of each axis runs from its larger left edge to its smaller right edge.
  const xLeft = Math.max(ax1, bx1), xRight = Math.min(ax2, bx2)
  const yLeft = Math.max(ay1, by1), yRight = Math.min(ay2, by2)
  const frames = [
    { phase: 'x', rec1, rec2, axis: 'x', ok: overlapX, activeLine: L('const overlapX'), pythonLine: P('overlap_x ='),
      why: `Check the x-axis first. The shared x-part runs from ${xLeft} to ${xRight}, and it has positive width only when ${xRight} is greater than ${xLeft}.`,
      compare: { left: { label: 'Shared right edge', value: xRight }, right: { label: 'Shared left edge', value: xLeft }, op: overlapX ? '>' : '<=', verdict: overlapX ? 'The x-part has positive width.' : 'No positive x-width, so the rectangles cannot share area.' },
      message: `x ranges [${ax1}, ${ax2}] and [${bx1}, ${bx2}] ${overlapX ? 'overlap' : 'do not overlap'}.` },
    { phase: 'y', rec1, rec2, axis: 'y', ok: overlapY, activeLine: L('const overlapY'), pythonLine: P('overlap_y ='),
      why: `Now the y-axis. The shared y-part runs from ${yLeft} to ${yRight}. Both axes must have positive width for the rectangles to share area.`,
      compare: { left: { label: 'Shared top edge', value: yRight }, right: { label: 'Shared bottom edge', value: yLeft }, op: overlapY ? '>' : '<=', verdict: overlapY ? 'The y-part has positive height.' : 'No positive y-height, so the rectangles cannot share area.' },
      message: `y ranges [${ay1}, ${ay2}] and [${by1}, ${by2}] ${overlapY ? 'overlap' : 'do not overlap'}.` },
    { phase: 'done', rec1, rec2, axis: null, ok: result, result, activeLine: L('return overlapX'), pythonLine: P('return overlap_x'),
      why: `Both axis checks are finished: x ${overlapX ? 'overlaps' : 'does not overlap'} and y ${overlapY ? 'overlaps' : 'does not overlap'}. The answer is ${result}, because positive-area overlap needs both.`,
      compare: null,
      message: result ? 'Both ranges overlap, so the rectangles share area.' : 'At least one axis has no overlap, so the rectangles are apart or only touch.' },
  ]
  return { input: { rec1, rec2 }, result, frames }
}
