// Monotonic stack sweep: each stack entry is a bar start and height that can still extend to the right.
// Official constraints (checked by parseInput): 1 <= length <= 100000, integers 0..10000.
// Visual limit (labelled, not a solver limit): the scene shows at most 40 bars.

export const OFFICIAL_MAX_LENGTH = 100000
export const VISUAL_LIMIT = 40
const HEIGHT_LIMIT = 10000

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty stack and set the best area to 0.' },
  { id: 'iterate', label: 'Read bar', description: 'Read the next bar height. Its start can reach back to earlier bars.' },
  { id: 'pop', label: 'Pop taller bar', description: 'The top bar is taller than the current bar, so its rectangle ends just before this bar. Record its area.' },
  { id: 'push', label: 'Push bar', description: 'Push the current bar with the start it can reach back to.' },
  { id: 'finalize', label: 'Flush stack', description: 'Bars left on the stack extend to the right end of the histogram. Record their areas.' },
  { id: 'done', label: 'Complete', description: 'The best area is the largest rectangle.' },
]

export function parseInput(text) {
  let heights
  try {
    heights = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of bar heights, for example [2,1,5,6,2,3].')
  }
  if (!Array.isArray(heights) || heights.length === 0) throw new Error('heights must be a non-empty array.')
  if (heights.length > OFFICIAL_MAX_LENGTH) throw new Error(`heights may have at most ${OFFICIAL_MAX_LENGTH} bars.`)
  if (heights.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene shows at most ${VISUAL_LIMIT} bars.`)
  if (!heights.every(value => Number.isInteger(value) && value >= 0 && value <= HEIGHT_LIMIT)) {
    throw new Error(`Every height must be an integer from 0 to ${HEIGHT_LIMIT}.`)
  }
  return heights
}

export function buildTrace(heights) {
  const n = heights.length
  const frames = []
  const stack = []
  let best = 0
  const emit = fields => frames.push({ i: -1, h: null, area: 0, rect: null, compare: null, ...fields,
    heights: [...heights], stack: stack.map(entry => ({ ...entry })), best })

  emit({ why: 'A stack of unfinished bars starts empty, and no rectangle has been measured yet.', phase: 'init', activeLine: 2, message: 'Start with an empty stack and best = 0.' })

  for (let i = 0; i < n; i++) {
    const h = heights[i]
    let start = i
    emit({ why: `Bar ${i} is ${h}. Until a shorter bar appears, it can reach back over every taller bar before it.`, phase: 'iterate', activeLine: 4, i, h, message: `Bar ${i} has height ${h}. Its start is ${i} for now.` })

    while (stack.length && stack[stack.length - 1].h > h) {
      const top = stack.pop()
      const area = top.h * (i - top.start)
      best = Math.max(best, area)
      start = top.start
      emit({ why: `The stack top is ${top.h} and the current bar is ${h}. The top cannot extend past ${h}, so its rectangle ends at bar ${i - 1}.`, compare: { left: { label: 'Top bar height', value: top.h }, right: { label: 'Current bar', value: h }, op: '>', verdict: 'Taller, so this rectangle ends here.' }, phase: 'pop', activeLine: 6, i, h, area,
        rect: { start: top.start, end: i - 1, height: top.h },
        message: `Pop height ${top.h} (start ${top.start}). Width ${i - top.start}, area ${area}.` })
    }

    stack.push({ start, h })
    emit({ why: `No taller bar is left on top, so bar ${i} (height ${h}) waits on the stack and can reach back to start ${start}.`, phase: 'push', activeLine: 9, i, h,
      message: `Push (start ${start}, height ${h}). The stack now has ${stack.length} bar${stack.length === 1 ? '' : 's'}.` })
  }

  for (const entry of [...stack]) {
    const area = entry.h * (n - entry.start)
    best = Math.max(best, area)
    emit({ why: `The bar of height ${entry.h} starting at ${entry.start} reaches the right end, so its width is ${n - entry.start}.`, phase: 'finalize', activeLine: 11, i: n - 1, h: entry.h, area,
      rect: { start: entry.start, end: n - 1, height: entry.h },
      message: `Flush height ${entry.h} (start ${entry.start}) to the right end. Width ${n - entry.start}, area ${area}.` })
  }

  emit({ why: 'Every bar has been pushed and flushed, so the best area is the answer.', phase: 'done', activeLine: 12, i: n - 1, message: `Done. The largest rectangle has area ${best}.` })
  return { input: [...heights], result: best, frames }
}

export const code = [
  'FUNCTION largestRectangleArea(heights)',
  '  stack ← empty list of (start, height); best ← 0',
  '  FOR i FROM 0 TO n − 1',
  '    start ← i',
  '    WHILE stack is not empty AND top.height > heights[i]',
  '      (start0, h) ← POP stack',
  '      best ← max(best, h × (i − start0))',
  '      start ← start0',
  '    PUSH (start, heights[i]) onto stack',
  '  FOR EACH (start0, h) IN stack',
  '    best ← max(best, h × (n − start0))',
  '  RETURN best',
]

export const python = `def largest_rectangle_area(heights):
    stack = []  # (start, height)
    best = 0
    for i, h in enumerate(heights):
        start = i
        while stack and stack[-1][1] > h:
            start0, top_height = stack.pop()
            best = max(best, top_height * (i - start0))
            start = start0
        stack.append((start, h))
    n = len(heights)
    for start0, height in stack:
        best = max(best, height * (n - start0))
    return best`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 12, 11: 13, 12: 14 }
