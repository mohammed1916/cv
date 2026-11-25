// A fixed-size window over the stream: append the new value, evict the oldest when the window overflows,
// and divide the running sum by the number of values actually in the window.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty window with the given size and a running sum of 0.' },
  { id: 'enqueue', label: 'Append', description: 'Append the new value to the back of the window and add it to the sum.' },
  { id: 'evict', label: 'Evict', description: 'The window is longer than its size, so remove the oldest value from the front.' },
  { id: 'average', label: 'Average', description: 'Divide the sum by the number of values in the window, not by the size.' },
  { id: 'done', label: 'Complete', description: 'Every value in the stream has produced an average.' },
]

// Input is JSON text: {"size": <positive integer>, "stream": [<numbers>]}.
// VISUAL LIMIT (not an official rule): at most 16 stream values and a window size up to 16 are drawn.
export const VISUAL_MAX_STREAM = 16

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"size": 3, "stream": [1, 10, 3, 5]}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Number.isInteger(parsed.size) || parsed.size < 1) {
    throw new Error('"size" must be a positive integer.')
  }
  if (!Array.isArray(parsed.stream) || !parsed.stream.every(Number.isFinite)) {
    throw new Error('"stream" must be an array of finite numbers.')
  }
  if (parsed.stream.length === 0) throw new Error('"stream" needs at least one value.')
  if (parsed.stream.length > VISUAL_MAX_STREAM || parsed.size > VISUAL_MAX_STREAM) {
    throw new Error(`Visual limit: this diagram draws at most ${VISUAL_MAX_STREAM} values and a window of ${VISUAL_MAX_STREAM}.`)
  }
  return { size: parsed.size, stream: [...parsed.stream] }
}

export function buildTrace({ size, stream }) {
  const frames = []
  const results = []
  const window = []
  let total = 0

  const snapshot = (fields) => ({
    size, stream, window: [...window], total, results: [...results], ...fields,
  })

  frames.push(snapshot({ phase: 'init', activeLine: 2, callIndex: -1, value: null, removed: null, average: null,
    message: `Create an empty window of size ${size}.` }))

  stream.forEach((value, callIndex) => {
    window.push(value)
    total += value
    frames.push(snapshot({ phase: 'enqueue', activeLine: 5, callIndex, value, removed: null, average: null,
      message: `next(${value}): append it, running sum is ${total}.` }))

    if (window.length > size) {
      const removed = window.shift()
      total -= removed
      frames.push(snapshot({ phase: 'evict', activeLine: 7, callIndex, value, removed, average: null,
        message: `Window holds ${window.length + 1} values, above size ${size}: evict ${removed}, sum is ${total}.` }))
    }

    const average = total / window.length
    results.push(average)
    frames.push(snapshot({ phase: 'average', activeLine: 8, callIndex, value, removed: null, average,
      message: `Average = ${total} / ${window.length} = ${Number(average.toFixed(5))}.` }))
  })

  frames.push(snapshot({ phase: 'done', activeLine: 8, callIndex: stream.length - 1, value: null, removed: null, average: null,
    message: `All ${stream.length} calls answered.` }))
  return { input: { size, stream }, result: results, frames }
}

export const code = [
  'CLASS MovingAverage',
  '  FUNCTION init(size)',
  '    capacity ← size; window ← empty queue; total ← 0',
  '  FUNCTION next(val)',
  '    APPEND val to window; total ← total + val',
  '    IF length(window) > capacity THEN',
  '      total ← total − (remove the oldest value from window)',
  '    RETURN total / length(window)',
]

export const python = `from collections import deque

class MovingAverage:
    def __init__(self, size: int):
        self.size = size
        self.window = deque()
        self.total = 0

    def next(self, val: int) -> float:
        self.window.append(val)
        self.total += val
        if len(self.window) > self.size:
            self.total -= self.window.popleft()
        return self.total / len(self.window)

def moving_averages(size, stream):
    ma = MovingAverage(size)
    return [ma.next(v) for v in stream]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 9, 5: 10, 6: 12, 7: 13, 8: 14 }
