// Sliding-window hit counter: a queue of timestamps. Before each count, hits that have
// left the window are evicted from the front. The window length is a visual parameter
// (the official design uses a fixed 300 seconds); see the parameter note in the input label.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty queue of hit timestamps.' },
  { id: 'hit', label: 'Record hit', description: 'Append the timestamp of a new request to the back of the queue.' },
  { id: 'cutoff', label: 'Compute cutoff', description: 'A hit at or before timestamp minus window has left the window.' },
  { id: 'evict', label: 'Evict expired', description: 'Remove the oldest hit from the front while it has expired.' },
  { id: 'count', label: 'Count', description: 'The queue now holds exactly the hits inside the window.' },
]

// Input is JSON: {"hits": [...], "timestamp": n, "windowSize": n}.
// Domain rules used here: hits are non-negative and non-decreasing, the query time is not
// earlier than the last hit (calls arrive in time order), and the window is positive.
// Official numeric bounds are not verified; no extra limit is imposed beyond these.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON like {"hits": [...], "timestamp": n, "windowSize": n}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object.')
  const { hits, timestamp, windowSize } = data
  if (!Array.isArray(hits)) throw new Error('hits must be an array of timestamps.')
  hits.forEach((t, i) => {
    if (typeof t !== 'number' || !Number.isFinite(t) || t < 0) throw new Error('Every hit timestamp must be a non-negative number.')
    if (i > 0 && t < hits[i - 1]) throw new Error('Hit timestamps must be in non-decreasing order.')
  })
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp) || timestamp < 0) throw new Error('timestamp must be a non-negative number.')
  if (hits.length > 0 && timestamp < hits[hits.length - 1]) throw new Error('The query time must not be earlier than the last hit.')
  if (typeof windowSize !== 'number' || !Number.isFinite(windowSize) || windowSize <= 0) throw new Error('windowSize must be a positive number.')
  return { hits: [...hits], timestamp, windowSize }
}

export function buildTrace(parsed) {
  const { hits, timestamp, windowSize } = parsed
  const frames = []
  const statuses = hits.map(() => 'pending')
  const queue = []
  // Every frame stores complete copies, so seeking backward never needs history.
  const snap = fields => frames.push({
    query: timestamp,
    window: windowSize,
    cutoff: null,
    result: null,
    removed: null,
    hitIndex: null,
    items: hits.map((time, index) => ({ time, index, status: statuses[index] })),
    queue: queue.map(index => hits[index]),
    ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: `We do this step and repeat it for every hit, then evict old hits from the front until the oldest one is inside the window. The queue starts empty, and the window is ${windowSize} seconds.`, message: `Start: empty queue, window ${windowSize} seconds.` })
  hits.forEach((t, i) => {
    queue.push(i)
    statuses[i] = 'queued'
    snap({ phase: 'hit', activeLine: 4, hitIndex: i, why: `Request ${i + 1} arrives at time ${t}. It joins the back of the queue, so the queue stays in arrival order and therefore sorted by time.`, message: `hit(${t}): append ${t} to the back of the queue.` })
  })

  const cutoff = timestamp - windowSize
  snap({
    phase: 'cutoff', activeLine: 6, cutoff,
    why: `The query is at time ${timestamp}. A hit only counts if it is newer than ${cutoff}, so ${cutoff} is the boundary of the window.`,
    message: `getHits(${timestamp}): cutoff = ${timestamp} - ${windowSize} = ${cutoff}. Hits at or before ${cutoff} have expired.`,
  })

  while (queue.length > 0 && hits[queue[0]] <= cutoff) {
    const index = queue.shift()
    statuses[index] = 'evicted'
    snap({
      phase: 'evict', activeLine: 8, cutoff, removed: hits[index], hitIndex: index,
      why: `The oldest hit is at ${hits[index]}. The queue is sorted, so if it has expired, the hits behind it may still be checked one by one.`,
      compare: { left: { label: 'Oldest hit', value: hits[index] }, right: { label: 'Cutoff', value: cutoff }, op: '<=', verdict: 'Expired, so it leaves the queue.' },
      message: `Remove ${hits[index]}: ${hits[index]} <= ${cutoff}, so it is outside the window.`,
    })
  }

  const result = queue.length
  snap({
    phase: 'count', activeLine: 9, cutoff, result,
    why: `The loop stops here because ${queue.length === 0 ? 'the queue is empty' : `the oldest remaining hit, ${hits[queue[0]]}, is newer than the cutoff ${cutoff}`}. The ${result} hit(s) left in the queue are the answer.`,
    message: `Return ${result}: ${result} hit(s) lie in the window (${cutoff}, ${timestamp}].`,
  })
  return { input: parsed, result, frames }
}

export const code = [
  'class HitCounter:',
  '  init: hits ← empty queue',
  '  hit(timestamp):',
  '    APPEND timestamp TO hits',
  '  getHits(timestamp):',
  '    cutoff ← timestamp - window',
  '    WHILE hits is not empty AND hits[0] <= cutoff:',
  '      REMOVE the front of hits',
  '    RETURN length(hits)',
]

export const python = `from collections import deque

class HitCounter:
    def __init__(self, window=300):
        self.hits = deque()
        self.window = window

    def hit(self, timestamp):
        self.hits.append(timestamp)

    def getHits(self, timestamp):
        cutoff = timestamp - self.window
        while self.hits and self.hits[0] <= cutoff:
            self.hits.popleft()
        return len(self.hits)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 5, 3: 7, 4: 8, 5: 9, 6: 10, 7: 11, 8: 12, 9: 13 }
