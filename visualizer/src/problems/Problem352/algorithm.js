// Data Stream as Disjoint Intervals: keep the seen values as sorted, disjoint, non-adjacent ranges.
// Each added value either joins an existing range, bridges two ranges, or starts a new range.

export const phases = [
  { id: 'start', label: 'Empty', description: 'No values seen yet, so there are no ranges.' },
  { id: 'locate', label: 'Locate', description: 'Find where the new value sits among the sorted ranges.' },
  { id: 'merge', label: 'Merge', description: 'The value touches or bridges neighbouring ranges, so they are combined.' },
  { id: 'insert', label: 'Insert', description: 'The value is not adjacent to any range, so it starts a new one.' },
  { id: 'done', label: 'Complete', description: 'Every value has been added; the ranges are the answer.' },
]

// Official constraints: 0 <= value <= 10^4, at most 3 * 10^4 calls. Visual limit: 40 values.
export function parseInput(text) {
  let values
  try { values = JSON.parse(String(text ?? '')) } catch { throw new Error('Enter a JSON array of values, for example [1,3,7,2,6].') }
  if (!Array.isArray(values) || values.some(v => !Number.isInteger(v) || v < 0 || v > 10000)) {
    throw new Error('Values must be integers from 0 to 10000.')
  }
  if (values.length > 40) throw new Error('Visual limit: this view accepts at most 40 values.')
  return values
}

export function buildTrace(values) {
  const ranges = []
  const frames = []
  const snapshot = () => ranges.map(([a, b]) => [a, b])
  const push = fields => frames.push({ ...fields, ranges: snapshot() })

  push({ phase: 'start', value: null, index: -1, activeLine: 1, message: 'Start with no ranges.' })

  values.forEach((value, index) => {
    // Insertion point: the first range that starts after value. Its left neighbour is the only
    // range that can end just before value; its right neighbour is the only one that can start just after.
    let position = ranges.findIndex(([start]) => start > value)
    if (position === -1) position = ranges.length
    push({ phase: 'locate', value, index, position, activeLine: 2,
      message: `Add ${value}: it belongs at position ${position} among the ranges.` })

    const left = position > 0 ? ranges[position - 1] : null
    const right = position < ranges.length ? ranges[position] : null
    const touchesLeft = left !== null && left[1] + 1 >= value
    const touchesRight = right !== null && value + 1 >= right[0]

    if (touchesLeft && touchesRight) {
      left[1] = Math.max(left[1], right[1], value)
      ranges.splice(position, 1)
      push({ phase: 'merge', value, index, position, activeLine: 5,
        message: `${value} bridges [${left[0]}, ${left[1] - 0}] and the next range: they merge.` })
    } else if (touchesLeft) {
      left[1] = Math.max(left[1], value)
      push({ phase: 'merge', value, index, position: position - 1, activeLine: 6,
        message: `${value} extends the range ending before it.` })
    } else if (touchesRight) {
      right[0] = Math.min(right[0], value)
      push({ phase: 'merge', value, index, position, activeLine: 6,
        message: `${value} extends the range starting after it.` })
    } else {
      ranges.splice(position, 0, [value, value])
      push({ phase: 'insert', value, index, position, activeLine: 7,
        message: `${value} is not adjacent to any range, so it starts a new one.` })
    }
  })

  push({ phase: 'done', value: null, index: values.length, activeLine: 9,
    message: `Done. ${ranges.length} range(s): ${ranges.map(([a, b]) => a === b ? `[${a}]` : `[${a}, ${b}]`).join(' ')}` })
  return { input: values, result: ranges.map(([a, b]) => [a, b]), frames }
}

export const code = [
  'FUNCTION addNum(value)',
  '  position ← first range whose start > value',
  '  touchesLeft ← previous range ends at value - 1 or later',
  '  touchesRight ← next range starts at value + 1 or earlier',
  '  IF touchesLeft AND touchesRight THEN merge both neighbours with value',
  '  ELSE IF touchesLeft OR touchesRight THEN extend that range to value',
  '  ELSE insert [value, value] at position',
  'FUNCTION getIntervals()',
  '  RETURN the sorted disjoint ranges',
]

export const python = `class SummaryRanges:
    def __init__(self):
        self.ranges = []

    def add_num(self, value):
        pos = len(self.ranges)
        for i, (start, end) in enumerate(self.ranges):
            if start > value:
                pos = i
                break
        left = self.ranges[pos - 1] if pos > 0 else None
        right = self.ranges[pos] if pos < len(self.ranges) else None
        touches_left = left is not None and left[1] + 1 >= value
        touches_right = right is not None and value + 1 >= right[0]
        if touches_left and touches_right:
            left[1] = max(left[1], right[1], value)
            del self.ranges[pos]
        elif touches_left:
            left[1] = max(left[1], value)
        elif touches_right:
            right[0] = min(right[0], value)
        else:
            self.ranges.insert(pos, [value, value])

    def get_intervals(self):
        return [[a, b] for a, b in self.ranges]


def summary_ranges(values):
    stream = SummaryRanges()
    for value in values:
        stream.add_num(value)
    return stream.get_intervals()`

export const pythonLineMap = { 1: 5, 2: 7, 3: 13, 4: 14, 5: 15, 6: 18, 7: 22, 8: 25, 9: 26 }
