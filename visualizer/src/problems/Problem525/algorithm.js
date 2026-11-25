// Balance walk: +1 for a 1 and -1 for a 0. Equal prefix balances at two indices
// bound a subarray with equal numbers of 0s and 1s; keep the earliest index per balance.

export const phases = [
  { id: 'init', label: 'Start', description: 'Record balance 0 at index -1, so a balanced prefix from the very start is measured.' },
  { id: 'scan', label: 'Read element', description: 'Look at the next element of the array.' },
  { id: 'update', label: 'Update balance', description: 'A 1 moves the balance up by one; a 0 moves it down by one.' },
  { id: 'hit', label: 'Repeated balance', description: 'This balance was seen before, so the window between the two indices is balanced.' },
  { id: 'store', label: 'New balance', description: 'First time this balance appears: remember its index.' },
  { id: 'done', label: 'Complete', description: 'Return the longest balanced window.' },
]

// Official constraints: 1 <= nums.length <= 10^5 and each value is 0 or 1.
// The visual cap of 40 values is a visual limit, not an official constraint.
export const VISUAL_LIMIT = 40

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of 0s and 1s, for example [0,1,1,0].')
  }
  if (!Array.isArray(values)) throw new Error('Enter a JSON array of 0s and 1s.')
  if (values.length < 1 || values.length > 100000) throw new Error('nums must contain between 1 and 100000 values.')
  if (!values.every(value => value === 0 || value === 1)) throw new Error('nums may contain only 0 and 1.')
  if (values.length > VISUAL_LIMIT) throw new Error(`Visual limit: use at most ${VISUAL_LIMIT} values so each step stays readable.`)
  return values
}

export function buildTrace(nums) {
  const frames = []
  const seen = new Map([[0, -1]])
  const walk = []
  let count = 0
  let best = 0
  let window = null

  const push = fields => frames.push({
    i: -1, value: null, count, best, window, walk: [...walk], seen: [...seen.entries()], ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: 'Start: balance 0 is recorded at index -1.' })

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i]
    push({ phase: 'scan', i, value, activeLine: 4, message: `Read nums[${i}] = ${value}.` })

    count += value === 1 ? 1 : -1
    walk.push(count)
    push({ phase: 'update', i, value, activeLine: 5, message: `Balance becomes ${count} (${value === 1 ? '+1 for a 1' : '-1 for a 0'}).` })

    if (seen.has(count)) {
      const first = seen.get(count)
      const length = i - first
      best = Math.max(best, length)
      window = [first + 1, i]
      push({ phase: 'hit', i, value, activeLine: 7, message: `Balance ${count} was first seen at index ${first}, so nums[${first + 1}..${i}] has length ${length}.` })
      window = null
    } else {
      seen.set(count, i)
      push({ phase: 'store', i, value, activeLine: 8, message: `First time balance ${count} appears: store index ${i}.` })
    }
  }

  push({ phase: 'done', i: nums.length, value: null, activeLine: 9, message: `Done. Longest balanced window: ${best}.` })
  return { input: nums, result: best, frames }
}

export const code = [
  'FUNCTION findMaxLength(nums)',
  '  firstSeen ← {0: -1}',
  '  count ← 0; best ← 0',
  '  FOR i ← 0 TO length(nums) - 1',
  '    count ← count + (+1 if nums[i] = 1 else -1)',
  '    IF count IS IN firstSeen THEN',
  '      best ← max(best, i - firstSeen[count])',
  '    ELSE firstSeen[count] ← i',
  '  RETURN best',
]

export const python = `def find_max_length(nums):
    first_seen = {0: -1}
    count = 0
    best = 0
    for i, num in enumerate(nums):
        count += 1 if num == 1 else -1
        if count in first_seen:
            best = max(best, i - first_seen[count])
        else:
            first_seen[count] = i
    return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 8, 8: 10, 9: 11 }
