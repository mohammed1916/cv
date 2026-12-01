// Range addition with a difference array: each update touches two cells, and one prefix-sum pass
// turns the differences back into values. Only structural index validity is enforced here
// (0 <= start <= end < length, integer increments). The official numeric bounds were not verified
// against a cached statement (none is recovered for this problem), so they are not enforced.

// Visual limit (labelled): the step-by-step trace copies the difference array for every frame,
// so it is limited to this size. The solver below has no such limit.
export const VISUAL_LIMIT = { length: 60, updates: 20 }

export const phases = [
  { id: 'init', label: 'Difference array', description: 'Create zeros for length + 1 cells, one spare cell for the end marker.' },
  { id: 'update', label: 'Next update', description: 'Read one update [start, end, inc].' },
  { id: 'mark-start', label: 'Mark start', description: 'Add inc at start: every value from start onward rises.' },
  { id: 'mark-end', label: 'Mark end', description: 'Subtract inc at end + 1: the rise stops after end.' },
  { id: 'prefix', label: 'Prefix sum', description: 'Start the running sum at 0 and walk the array left to right.' },
  { id: 'accumulate', label: 'Accumulate', description: 'Add the difference at i to the running sum.' },
  { id: 'emit', label: 'Emit value', description: 'The running sum is the final value at index i.' },
  { id: 'done', label: 'Complete', description: 'Return the final array.' },
]

// Input: a JSON object { "length": n, "updates": [[start, end, inc], ...] }.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let spec
  try {
    spec = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON object such as {"length":5,"updates":[[1,3,2]]}.')
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw new Error('Input must be an object with length and updates.')
  const { length, updates } = spec
  if (!Number.isInteger(length) || length < 1) throw new Error('length must be a positive integer.')
  if (!Array.isArray(updates)) throw new Error('updates must be an array.')
  updates.forEach((update, index) => {
    if (!Array.isArray(update) || update.length !== 3) throw new Error(`update ${index} must be [start, end, inc].`)
    const [start, end, inc] = update
    if (!Number.isInteger(start) || !Number.isInteger(end) || !Number.isInteger(inc)) throw new Error(`update ${index} must use integers.`)
    if (start < 0 || end < start || end >= length) throw new Error(`update ${index} must satisfy 0 <= start <= end < length.`)
  })
  return { length, updates }
}

// The real algorithm, unrestricted.
export function getModifiedArray(length, updates) {
  const diff = new Array(length + 1).fill(0)
  for (const [start, end, inc] of updates) {
    diff[start] += inc
    diff[end + 1] -= inc
  }
  const result = []
  let running = 0
  for (let i = 0; i < length; i++) {
    running += diff[i]
    result.push(running)
  }
  return result
}

export function buildTrace({ length, updates }) {
  if (length > VISUAL_LIMIT.length || updates.length > VISUAL_LIMIT.updates) {
    throw new Error(`Visual limit: the step-by-step trace covers up to length ${VISUAL_LIMIT.length} and ${VISUAL_LIMIT.updates} updates. The solver itself has no such limit.`)
  }
  const frames = []
  const diff = new Array(length + 1).fill(0)
  const push = fields => frames.push({
    diff: [...diff], result: new Array(length).fill(null), cursor: null, currentUpdate: null, mark: null, running: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it for each update, then once for each index, so every value is final. The extra cell at the end catches the stop mark of an update that reaches the last index.', message: `Create a difference array of ${length + 1} zeros.` })

  updates.forEach((update, index) => {
    const [start, end, inc] = update
    push({ phase: 'update', activeLine: 3, currentUpdate: update, why: `Update ${index} adds ${inc} to every index from ${start} to ${end}. Writing two marks is cheaper than adding to each index.`, message: `Update ${index}: add ${inc} to indices ${start} through ${end}.` })
    diff[start] += inc
    push({ phase: 'mark-start', activeLine: 4, currentUpdate: update, mark: start, why: `The start mark makes every value from index ${start} onward rise by ${inc}, which is the first half of the update.`, message: `diff[${start}] += ${inc}, now ${diff[start]}.` })
    diff[end + 1] -= inc
    push({ phase: 'mark-end', activeLine: 5, currentUpdate: update, mark: end + 1, why: `The end mark at ${end + 1} cancels the rise after index ${end}, so only indices ${start} through ${end} keep the increase.`, message: `diff[${end + 1}] −= ${inc}, now ${diff[end + 1]}.` })
  })

  const result = new Array(length).fill(null)
  push({ phase: 'prefix', activeLine: 6, running: 0, why: 'The updates are all marked, so we now turn the difference marks into values. A running sum from the left recovers each final value.', message: 'Start the running sum at 0.' })
  let running = 0
  for (let i = 0; i < length; i++) {
    running += diff[i]
    push({ phase: 'accumulate', activeLine: 8, cursor: i, running, result: [...result], why: `Adding diff[${i}] to the running sum gives the total change up to index ${i}, which is that index's final value.`, message: `running += diff[${i}], so running = ${running}.` })
    result[i] = running
    push({ phase: 'emit', activeLine: 9, cursor: i, running, result: [...result], why: `Index ${i} now holds ${running}, so it is written into the result. The loop moves on to the next index.`, message: `Value at index ${i} is ${running}.` })
  }

  push({ phase: 'done', activeLine: 10, result: [...result], why: 'The loop stops here because every index from 0 to length minus 1 has its value. The result is returned.', message: `Return [${result.join(', ')}].` })
  return { input: { length, updates }, result: [...result], frames }
}

export const code = [
  'FUNCTION getModifiedArray(length, updates)',
  '  diff ← array of length + 1 zeros',
  '  FOR EACH [start, end, inc] IN updates',
  '    diff[start] ← diff[start] + inc',
  '    diff[end + 1] ← diff[end + 1] − inc',
  '  result ← empty list; running ← 0',
  '  FOR i ← 0 TO length − 1',
  '    running ← running + diff[i]',
  '    APPEND running TO result',
  '  RETURN result',
]

export const python = `def getModifiedArray(length, updates):
    diff = [0] * (length + 1)
    for start, end, inc in updates:
        diff[start] += inc
        diff[end + 1] -= inc
    result = []
    running = 0
    for i in range(length):
        running += diff[i]
        result.append(running)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 9, 9: 10, 10: 11 }
