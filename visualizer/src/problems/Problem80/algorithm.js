// Two-pointer compaction: `read` scans every value, `write` marks the next slot in the accepted prefix.
// Official constraints (checked by parseInput): 1 <= length <= 30000, integers -10000..10000, sorted non-decreasing.
// Visual limit (labelled, not a solver limit): the scene shows at most 40 values.

export const OFFICIAL_MAX_LENGTH = 30000
export const VISUAL_LIMIT = 40
const VALUE_LIMIT = 10000

export const phases = [
  { id: 'init', label: 'Start', description: 'Set write to 0. Each value may appear at most twice in the accepted prefix.' },
  { id: 'scan', label: 'Scan', description: 'Read the next value and compare it with the value two slots back in the accepted prefix.' },
  { id: 'keep', label: 'Keep', description: 'Copy the value to the write slot and advance write.' },
  { id: 'skip', label: 'Skip', description: 'The value would be a third copy, so leave write where it is.' },
  { id: 'done', label: 'Complete', description: 'The first k values are the answer, where k is the final write.' },
]

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers, for example [1,1,1,2,2,3].')
  }
  if (!Array.isArray(values)) throw new Error('nums must be an array.')
  if (values.length === 0) throw new Error('nums must contain at least one value.')
  if (values.length > OFFICIAL_MAX_LENGTH) throw new Error(`nums may have at most ${OFFICIAL_MAX_LENGTH} values.`)
  if (values.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene shows at most ${VISUAL_LIMIT} values.`)
  if (!values.every(value => Number.isInteger(value) && Math.abs(value) <= VALUE_LIMIT)) {
    throw new Error(`Every value must be an integer from -${VALUE_LIMIT} to ${VALUE_LIMIT}.`)
  }
  if (values.some((value, index) => index > 0 && value < values[index - 1])) {
    throw new Error('nums must be sorted in non-decreasing order.')
  }
  return values
}

export function buildTrace(input) {
  const nums = [...input]
  const frames = []
  let write = 0

  frames.push({ phase: 'init', activeLine: 2, read: -1, write, nums: [...nums], keptIndex: null, skipIndex: null,
    why: 'The accepted prefix starts empty, and each value may be kept at most twice.', compare: null,
    message: 'Start with write = 0. Each value may appear at most twice in the accepted prefix.' })

  for (let read = 0; read < nums.length; read++) {
    const value = nums[read]
    const keep = write < 2 || value > nums[write - 2]
    const comparison = write < 2
      ? `write = ${write} is below 2, so nums[${read}] = ${value} is always kept.`
      : `Compare nums[${read}] = ${value} with nums[write − 2] = nums[${write - 2}] = ${nums[write - 2]}.`
    const compare = write < 2
      ? null
      : { left: { label: `nums[${read}]`, value }, right: { label: `nums[write - 2]`, value: nums[write - 2] }, op: keep ? '>' : '<=', verdict: keep ? 'Larger than two slots back, so it is a new kind of value to keep.' : 'Not larger, so it would be a third copy.' }
    const why = write < 2
      ? `Only ${write} value${write === 1 ? ' is' : 's are'} accepted so far, which is below the limit of 2, so ${value} must be kept.`
      : keep
        ? `${value} is larger than nums[${write - 2}] = ${nums[write - 2]}, so it is not a third copy and can be kept.`
        : `${value} is not larger than nums[${write - 2}] = ${nums[write - 2]}, so keeping it would give a third copy.`
    frames.push({ phase: 'scan', activeLine: 4, read, write, nums: [...nums], keptIndex: null, skipIndex: null,
      why, compare, message: comparison })

    if (keep) {
      const slot = write
      nums[slot] = value
      write += 1
      frames.push({ phase: 'keep', activeLine: 6, read, write, nums: [...nums], keptIndex: slot, skipIndex: null,
        why: 'Copying the value into the write slot builds the accepted prefix in place.', compare: null,
        message: `Keep ${value}: copy it to index ${slot}, then write = ${write}.` })
    } else {
      frames.push({ phase: 'skip', activeLine: 7, read, write, nums: [...nums], keptIndex: null, skipIndex: read,
        why: 'A third copy would break the rule of at most two, so this value is left out.', compare: null,
        message: `Skip nums[${read}] = ${value}: it would be a third copy, so write stays ${write}.` })
    }
  }

  frames.push({ phase: 'done', activeLine: 8, read: nums.length, write, nums: [...nums], keptIndex: null, skipIndex: null,
    why: 'Every value has been read, so write is the length of the accepted prefix.', compare: null,
    message: `Done. k = ${write}; the first ${write} values are the answer.` })

  return { input: [...input], result: { k: write, prefix: nums.slice(0, write) }, frames }
}

export const code = [
  'FUNCTION removeDuplicates(nums)',
  '  write ← 0',
  '  FOR read FROM 0 TO length(nums) − 1',
  '    IF write < 2 OR nums[read] > nums[write − 2] THEN',
  '      nums[write] ← nums[read]',
  '      write ← write + 1',
  '    ELSE skip nums[read], because it would be a third copy',
  '  RETURN write',
]

export const python = `def remove_duplicates(nums):
    write = 0
    for read in range(len(nums)):
        if write < 2 or nums[read] > nums[write - 2]:
            nums[write] = nums[read]
            write += 1
        # else: skip, it would be a third copy
    return write`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
