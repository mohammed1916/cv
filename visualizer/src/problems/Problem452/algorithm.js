// Sort balloons by their right end, then reuse one arrow for every balloon it still touches.
export const phases = [
  { id: 'start', label: 'Start', description: 'Read the balloon intervals in their input order.' },
  { id: 'sorted', label: 'Sort by end', description: 'Order the intervals by right endpoint, earliest end first.' },
  { id: 'first_arrow', label: 'First arrow', description: 'Shoot the first arrow at the right end of the earliest-ending balloon.' },
  { id: 'checking', label: 'Check balloon', description: 'Compare the next balloon start with the position of the current arrow.' },
  { id: 'overlap', label: 'Same arrow', description: 'The arrow is inside this balloon, because its start is not after the arrow and its end is not before it.' },
  { id: 'new_arrow', label: 'New arrow', description: 'The balloon starts after the arrow, so no current arrow reaches it; shoot a new arrow at its right end.' },
  { id: 'done', label: 'Complete', description: 'Return the number of arrows used.' },
]

// Visual limit, not an official constraint: at most 12 balloons keep every snapshot readable.
export const VISUAL_MAX_BALLOONS = 12

const PAIR = /\[\s*(-?\d+)\s*,\s*(-?\d+)\s*\]/g

// Official constraints (checked against local reference): 1 <= points.length <= 10^5,
// and -2^31 <= xstart < xend <= 2^31 - 1 for every balloon.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  const pairs = [...source.matchAll(PAIR)].map(([, start, end]) => [Number(start), Number(end)])
  if (source.replace(PAIR, '').replace(/[\s,]/g, '') !== '') {
    throw new Error('Write each balloon as [start,end], for example [2,8] [5,11].')
  }
  if (pairs.length === 0) throw new Error('Enter at least one balloon.')
  if (pairs.length > VISUAL_MAX_BALLOONS) throw new Error(`The visual accepts at most ${VISUAL_MAX_BALLOONS} balloons.`)
  for (const [start, end] of pairs) {
    if (!(start < end)) throw new Error(`Balloon [${start},${end}] needs start < end.`)
    if (start < -(2 ** 31) || end > 2 ** 31 - 1) throw new Error('Coordinates must fit in a signed 32-bit integer.')
  }
  return pairs
}

export function buildTrace(points) {
  const frames = []
  let balloons = points.map(([start, end]) => [start, end])
  let sorted = false
  let current = null
  let arrows = 0
  let arrow = null
  let group = []

  // Each frame is a full snapshot: copies of the balloons and the covered group at that moment.
  const push = fields => frames.push({
    balloons: balloons.map(balloon => [...balloon]),
    sorted,
    current,
    arrows,
    arrow,
    group: [...group],
    ...fields,
  })

  push({ phase: 'start', activeLine: 2, message: `${points.length} balloons to pop.` })
  if (points.length === 0) {
    push({ phase: 'done', activeLine: 2, message: 'No balloons: 0 arrows.' })
    return { input: points, result: 0, frames }
  }

  balloons = points.map(([start, end]) => [start, end]).sort((a, b) => a[1] - b[1])
  sorted = true
  push({ phase: 'sorted', activeLine: 3, message: `Sorted by right end: ${balloons.map(([s, e]) => `[${s},${e}]`).join(' ')}.` })

  arrows = 1
  arrow = balloons[0][1]
  current = 0
  group = [0]
  push({ phase: 'first_arrow', activeLine: 5, message: `First arrow at ${arrow}, the right end of [${balloons[0][0]},${balloons[0][1]}].` })

  for (let i = 1; i < balloons.length; i++) {
    current = i
    const [start, end] = balloons[i]
    push({
      phase: 'checking', activeLine: 7,
      message: `Balloon ${i} starts at ${start}; the arrow is at ${arrow}. ${start > arrow ? 'The start is after the arrow.' : 'The start is not after the arrow.'}`,
    })
    if (start > arrow) {
      arrows++
      arrow = end
      group = [i]
      push({ phase: 'new_arrow', activeLine: 9, message: `No current arrow reaches it. Shoot arrow ${arrows} at ${arrow}.` })
    } else {
      group = [...group, i]
      push({ phase: 'overlap', activeLine: 7, message: `The arrow at ${arrow} also pops [${start},${end}].` })
    }
  }

  current = null
  push({ phase: 'done', activeLine: 10, message: `Done: ${arrows} arrows.` })
  return { input: points, result: arrows, frames }
}

export const code = [
  'FUNCTION minArrows(points)',
  '  IF points is empty THEN RETURN 0',
  '  ordered ← points sorted by right end, ascending',
  '  arrows ← 1',
  '  arrow ← right end of ordered[0]',
  '  FOR i FROM 1 TO length(ordered) - 1',
  '    IF left end of ordered[i] > arrow THEN',
  '      arrows ← arrows + 1',
  '      arrow ← right end of ordered[i]',
  '  RETURN arrows',
]

export const python = `def find_min_arrow_shots(points):
    if not points:
        return 0
    ordered = sorted(points, key=lambda balloon: balloon[1])
    arrows = 1
    arrow = ordered[0][1]
    for start, end in ordered[1:]:
        if start > arrow:
            arrows += 1
            arrow = end
    return arrows`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11 }
