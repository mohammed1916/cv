// Construct the Rectangle: choose length L >= width W with L * W = area and L - W as small as possible.
// Searching widths downward from floor(sqrt(area)) finds the answer first: the first width that
// divides area gives the closest pair, because any larger divisor below sqrt(area) would have been seen first.

export const phases = [
  { id: 'init', label: 'Start', description: 'The width cannot exceed the square root of the area, so start there.' },
  { id: 'test', label: 'Test width', description: 'Does this width divide the area evenly? If so, the other side is area / width.' },
  { id: 'shrink', label: 'Shrink width', description: 'The width does not divide the area, so try the next smaller width.' },
  { id: 'done', label: 'Return', description: 'Return [length, width] with length >= width.' },
]

// Official constraint: 1 <= area <= 10^7 (verified against the local statement archive).
export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('area must be a whole number.')
  const area = Number(digits)
  if (area < 1 || area > 10000000) throw new Error('area must be from 1 to 10^7.')
  return area
}

function isqrt(value) {
  let root = Math.floor(Math.sqrt(value))
  while (root * root > value) root--
  while ((root + 1) * (root + 1) <= value) root++
  return root
}

export function buildTrace(area) {
  const frames = []
  const tested = []
  const push = fields => frames.push({
    phase: 'init', activeLine: 2, width: null, remainder: null, length: null, found: false, done: false,
    message: '', why: '', compare: null,
    ...fields,
    tested: tested.map(entry => ({ ...entry })),
  })

  let w = isqrt(area)
  push({ phase: 'init', activeLine: 2, width: w,
    why: `We do this step and repeat it until a width divides ${area} evenly. The search starts at the largest width that can be the short side, floor(sqrt(${area})) = ${w}, because the short side can never be larger than the square root.`,
    message: `Start with width = floor(sqrt(${area})) = ${w}.` })

  while (area % w !== 0) {
    const remainder = area % w
    tested.push({ width: w, remainder })
    push({ phase: 'test', activeLine: 3, width: w, remainder,
      why: `The loop condition checks whether ${w} divides ${area}. ${area} mod ${w} leaves ${remainder}, so the loop keeps going.`,
      compare: { left: { label: 'Remainder', value: remainder }, right: { label: 'Required remainder', value: 0 }, op: '≠', verdict: 'Not equal, so this width does not divide the area. Keep searching.' },
      message: `${area} mod ${w} = ${remainder}, not 0: this width does not fit.` })
    w -= 1
    push({ phase: 'shrink', activeLine: 4, width: w,
      why: `Width ${w + 1} is not a divisor, so the search moves one step down to ${w}. The short side is still at most the square root, so no width is skipped.`,
      message: `Try the next smaller width, ${w}.` })
  }

  tested.push({ width: w, remainder: 0 })
  const length = area / w
  push({ phase: 'test', activeLine: 3, width: w, remainder: 0, found: true,
    why: `The loop stops here because ${area} mod ${w} = 0, so ${w} divides ${area} exactly. This is the first divisor found from the top, so the pair is the closest one.`,
    compare: { left: { label: 'Remainder', value: 0 }, right: { label: 'Required remainder', value: 0 }, op: '=', verdict: 'Equal, so the loop exits with this width.' },
    message: `${area} mod ${w} = 0: ${w} divides ${area}.` })
  push({ phase: 'done', activeLine: 5, width: w, length, found: true, done: true,
    why: `Return the pair: the other side is ${area} / ${w} = ${length}. Since ${length} >= ${w}, the length is the longer side and the difference ${length - w} cannot be made smaller.`,
    message: `Return [${length}, ${w}]: length ${length} >= width ${w}, and the difference ${length - w} is the smallest possible.` })

  return { input: area, result: [length, w], frames }
}

export const code = [
  'FUNCTION constructRectangle(area)',
  '  w ← floor(sqrt(area))',
  '  WHILE area mod w ≠ 0 DO',
  '    w ← w − 1',
  '  RETURN [area / w, w]',
]

export const python = `import math

def construct_rectangle(area):
    w = math.isqrt(area)
    while area % w != 0:
        w -= 1
    return [area // w, w]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7 }
