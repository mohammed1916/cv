// Up/down recurrence: up is the longest wiggle ending with a rise, down the longest ending with a fall.
// The "points" shown in the visual are the indices where the wiggle was extended.

export const phases = [
  { id: 'init', label: 'Start', description: 'A single element is already a wiggle, so start with up = down = 1.' },
  { id: 'scan', label: 'Compare', description: 'Compare the current element with the previous one.' },
  { id: 'rise', label: 'Rise', description: 'A rise after a fall extends the wiggle: up = down + 1.' },
  { id: 'fall', label: 'Fall', description: 'A fall after a rise extends the wiggle: down = up + 1.' },
  { id: 'flat', label: 'Equal', description: 'Equal neighbours add nothing: keep up and down unchanged.' },
  { id: 'done', label: 'Complete', description: 'Return the longer of up and down.' },
]

// Official constraints (checked against the local statement copy): 1 <= length <= 1000 and 0 <= nums[i] <= 1000.
// Input text: a comma- or space-separated list, optionally in brackets, e.g. "8,3,11,11,5,14,2,9,6,13".
const MAX_LENGTH = 1000
const MAX_VALUE = 1000

export function parseInput(text) {
  const tokens = String(text ?? '').replace(/[[\]]/g, ' ').split(/[\s,]+/).filter(Boolean)
  if (tokens.length === 0) throw new Error('Enter at least one number.')
  if (tokens.length > MAX_LENGTH) throw new Error('nums has at most 1000 elements.')
  return tokens.map(token => {
    if (!/^\d+$/.test(token)) throw new Error(`"${token}" is not a whole number.`)
    const value = Number(token)
    if (value > MAX_VALUE) throw new Error('Each value must be between 0 and 1000.')
    return value
  })
}

// Returns {input, result, frames}. Each frame copies `selected` (indices where the wiggle was extended).
export function buildTrace(nums) {
  const frames = []
  let up = 1
  let down = 1
  let selected = [0]
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    up,
    down,
    selected: [...selected],
    index: null,
    result: null,
    ...extra,
  })

  if (nums.length <= 1) {
    snap('init', 2, `Length ${nums.length} <= 1: the answer is ${nums.length}.`, {
      why: `There ${nums.length === 1 ? 'is 1 value' : 'are 0 values'}, so there is no neighbour pair to compare. The answer is the length itself.`,
    })
    snap('done', 2, `Return ${nums.length}.`, {
      result: nums.length,
      why: 'Nothing is left to scan, so the function returns the length straight away.',
    })
    return { input: [...nums], result: nums.length, frames }
  }

  snap('init', 3, `up = 1 and down = 1 (the first element counts as either kind of end).`, {
    why: 'Any single value is a wiggle of length 1, so both counters start at 1 before the first pair is compared.',
  })

  // Compare the current value with its left neighbour; the verdict names what the pair allows.
  const pairCompare = i => {
    const op = nums[i] > nums[i - 1] ? '>' : nums[i] < nums[i - 1] ? '<' : '='
    const verdict = op === '>' ? 'A rise, so it may extend a wiggle that ended in a fall.'
      : op === '<' ? 'A fall, so it may extend a wiggle that ended in a rise.'
        : 'Equal values, so the pair is not a wiggle step.'
    return { left: { label: `nums[${i}]`, value: nums[i] }, right: { label: `nums[${i - 1}]`, value: nums[i - 1] }, op, verdict }
  }

  for (let i = 1; i < nums.length; i++) {
    snap('scan', 4, `Compare nums[${i}] = ${nums[i]} with nums[${i - 1}] = ${nums[i - 1]}.`, {
      index: i,
      compare: pairCompare(i),
      why: `Look at the pair nums[${i - 1}] and nums[${i}] to find the direction of this step. Only a change of direction can extend the wiggle.`,
    })
    if (nums[i] > nums[i - 1]) {
      up = down + 1
      selected = [...selected, i]
      snap('rise', 5, `Rise: up = down + 1 = ${up}.`, {
        index: i,
        why: `${nums[i]} is larger than ${nums[i - 1]}, so this step rises. A rise follows a fall-ending wiggle of length down = ${down}, so up becomes ${up}.`,
      })
    } else if (nums[i] < nums[i - 1]) {
      down = up + 1
      selected = [...selected, i]
      snap('fall', 6, `Fall: down = up + 1 = ${down}.`, {
        index: i,
        why: `${nums[i]} is smaller than ${nums[i - 1]}, so this step falls. A fall follows a rise-ending wiggle of length up = ${up}, so down becomes ${down}.`,
      })
    } else {
      snap('flat', 6, 'Equal neighbours do not change the wiggle.', {
        index: i,
        why: `${nums[i]} equals ${nums[i - 1]}, so neither direction is present. The counters stay as they are and this value is skipped.`,
      })
    }
  }

  // The for loop has no pairs left, so it stops here; the answer is the longer wiggle.
  const result = Math.max(up, down)
  snap('done', 7, `Return max(up=${up}, down=${down}) = ${result}.`, {
    index: null,
    result,
    compare: { left: { label: 'up', value: up }, right: { label: 'down', value: down }, op: up >= down ? '>=' : '<', verdict: 'The longer counter is the answer.' },
    why: `The loop stops because every neighbour pair has been compared. A wiggle can end on either a rise or a fall, so the answer is the larger of up and down.`,
  })
  return { input: [...nums], result, frames }
}

export const code = [
  'FUNCTION wiggleMaxLength(nums)',
  '  IF length(nums) ≤ 1 THEN RETURN length(nums)',
  '  up ← 1, down ← 1',
  '  FOR i ← 1 TO length(nums) − 1',
  '    IF nums[i] > nums[i − 1] THEN up ← down + 1',
  '    ELSE IF nums[i] < nums[i − 1] THEN down ← up + 1',
  '  RETURN max(up, down)',
]

export const python = `def wiggle_max_length(nums):
    if len(nums) <= 1:
        return len(nums)
    up = 1
    down = 1
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            up = down + 1
        elif nums[i] < nums[i - 1]:
            down = up + 1
    return max(up, down)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 9, 7: 11 }
