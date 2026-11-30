// Zigzag Iterator: return values from two vectors alternately. A queue holds the vectors
// that still have values, each with a cursor; next() takes the front entry and requeues it.

// Visual limit (not a solver limit): frames copy the queue and output, so the workspace
// draws at most this many total values across both vectors.
export const VISUAL_LIMIT = 400

export const phases = [
  { id: 'init', label: 'Start', description: 'Queue every non-empty vector with its cursor at 0, in the order given.' },
  { id: 'check', label: 'hasNext', description: 'hasNext is true while the queue is not empty.' },
  { id: 'take', label: 'Take front', description: 'next() removes the front entry: a vector and its cursor.' },
  { id: 'requeue', label: 'Requeue', description: 'If the vector has another value, push it to the back with the cursor moved on.' },
  { id: 'emit', label: 'Return value', description: 'Return the value at the cursor that was taken.' },
  { id: 'done', label: 'Complete', description: 'The queue is empty, so hasNext is false and every value has been returned.' },
]

// Accepts JSON: two arrays of integers, for example [[1, 2, 3], [4, 5]].
export function parseInput(text) {
  let vectors
  try {
    vectors = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter two arrays as JSON, for example [[1, 2, 3], [4, 5]].')
  }
  if (!Array.isArray(vectors) || vectors.length !== 2 || !vectors.every(Array.isArray)) {
    throw new Error('The input must be a JSON array holding exactly two arrays.')
  }
  if (!vectors.every(vector => vector.every(value => Number.isInteger(value)))) throw new Error('Every value must be an integer.')
  if (vectors[0].length + vectors[1].length > VISUAL_LIMIT) {
    throw new Error(`The workspace draws up to ${VISUAL_LIMIT} values in total. The Python solution has no such limit.`)
  }
  return vectors
}

export function buildTrace(input) {
  const vectors = input.map(vector => [...vector])
  const queue = []
  const output = []
  const frames = []
  const snap = fields => frames.push({ ...fields, queue: queue.map(item => ({ ...item })), output: [...output] })

  vectors.forEach((vector, id) => { if (vector.length > 0) queue.push({ id, index: 0 }) })
  snap({ phase: 'init', activeLine: 3, current: null, value: null,
    why: `We do this step and repeat it until the queue is empty. First, each of the ${queue.length} non-empty vector(s) joins the queue once, at cursor 0.`,
    compare: null,
    message: `Queue ${queue.length} non-empty vector(s) with cursor 0.` })

  for (;;) {
    if (queue.length === 0) {
      snap({ phase: 'done', activeLine: 5, current: null, value: null,
        why: `The loop stops here because the queue is empty, so hasNext is false. Every value of both vectors has been returned, and the output is complete.`,
        compare: null,
        message: `hasNext is false. Zigzag output: [${output.join(', ')}].` })
      break
    }
    snap({ phase: 'check', activeLine: 5, current: null, value: null,
      why: `hasNext looks at the queue. It holds ${queue.length} entr${queue.length === 1 ? 'y' : 'ies'}, so another value is still waiting and the loop continues.`,
      compare: { left: { label: 'Queue entries', value: queue.length }, right: { label: 'Empty means', value: 0 }, op: '>', verdict: 'Not empty, so hasNext is true.' },
      message: `hasNext is true: the queue holds ${queue.length} entr${queue.length === 1 ? 'y' : 'ies'}.` })

    const { id, index } = queue.shift()
    const current = { id, index }
    snap({ phase: 'take', activeLine: 7, current, value: null,
      why: `next() takes the front entry, which is vector ${id + 1} at cursor ${index}. Taking from the front keeps the vectors in turn.`,
      compare: null,
      message: `Take the front entry: vector ${id + 1} at cursor ${index}.` })

    if (index + 1 < vectors[id].length) {
      queue.push({ id, index: index + 1 })
      snap({ phase: 'requeue', activeLine: 8, current, value: null,
        why: `The next cursor ${index + 1} is still inside vector ${id + 1}, which has ${vectors[id].length} values. Pushing it to the back lets it wait for its next turn.`,
        compare: { left: { label: 'Next cursor', value: index + 1 }, right: { label: 'Vector length', value: vectors[id].length }, op: '<', verdict: 'Inside the vector, so the entry goes back in the queue.' },
        message: `Vector ${id + 1} has more values, so push it back with cursor ${index + 1}.` })
    } else {
      snap({ phase: 'requeue', activeLine: 8, current, value: null,
        why: `The next cursor ${index + 1} is past the end of vector ${id + 1}, which has ${vectors[id].length} values. The vector is dropped, so it is not pushed back.`,
        compare: { left: { label: 'Next cursor', value: index + 1 }, right: { label: 'Vector length', value: vectors[id].length }, op: '>=', verdict: 'Past the end, so the vector is not requeued.' },
        message: `Vector ${id + 1} is exhausted, so it is not pushed back.` })
    }

    const value = vectors[id][index]
    output.push(value)
    snap({ phase: 'emit', activeLine: 9, current, value,
      why: `The value at cursor ${index} in vector ${id + 1} is ${value}, so next() returns it now. The output now holds ${output.length} value(s).`,
      compare: null,
      message: `Return ${value} from vector ${id + 1}.` })
  }

  return { input: vectors, result: [...output], frames }
}

export const code = [
  'CLASS ZigzagIterator',
  '  CONSTRUCTOR(v1, v2)',
  '    queue ← (vector, 0) for each non-empty vector in v1, v2',
  '  FUNCTION hasNext()',
  '    RETURN queue is not empty',
  '  FUNCTION next()',
  '    (vector, index) ← queue.popFront()',
  '    IF index + 1 < length(vector) THEN queue.pushBack((vector, index + 1))',
  '    RETURN vector[index]',
]

export const python = `from collections import deque

class ZigzagIterator:
    def __init__(self, v1, v2):
        self.queue = deque((vector, 0) for vector in (v1, v2) if vector)
    def hasNext(self):
        return len(self.queue) > 0
    def next(self):
        vector, index = self.queue.popleft()
        if index + 1 < len(vector):
            self.queue.append((vector, index + 1))
        return vector[index]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11 }
