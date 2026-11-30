// Single Number III: XOR of all values equals a XOR b, where a and b are the two values that appear once.
// Lowest set bit of that XOR is set in exactly one of a and b, so splitting by it and XOR-ing each side isolates them.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the running XOR at 0 and both groups at 0.' },
  { id: 'xor', label: 'Combine all', description: 'XOR every value into one accumulator. Equal pairs cancel, leaving a XOR b.' },
  { id: 'isolate', label: 'Lowest set bit', description: 'Keep only the lowest bit set in the accumulator. a and b differ at that bit.' },
  { id: 'partition', label: 'Split groups', description: 'Each value joins the group whose bit is set or clear, and that group is XOR-ed.' },
  { id: 'done', label: 'Complete', description: 'Each group now holds one of the two unique values.' },
]

// Official constraints (checked against local-reference/leetcode/raw): 2 <= length <= 3 * 10^4,
// each value fits a signed 32-bit integer, every value appears twice except two values that appear once.
const MAX_LENGTH = 30000
const INT32_MIN = -(2 ** 31)
const INT32_MAX = 2 ** 31 - 1

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers, such as [1, 2, 1, 3].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array.')
  if (values.length < 2 || values.length > MAX_LENGTH) throw new Error(`The array needs 2 to ${MAX_LENGTH} values.`)
  for (const value of values) {
    if (!Number.isInteger(value) || value < INT32_MIN || value > INT32_MAX) throw new Error('Every value must be a 32-bit signed integer.')
  }
  const counts = new Map()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  const once = [...counts.values()].filter(count => count === 1).length
  const badCount = [...counts.values()].some(count => count !== 1 && count !== 2)
  if (badCount || once !== 2) throw new Error('Each value must appear twice, except exactly two values that appear once.')
  return values
}

export function buildTrace(nums) {
  const frames = []
  let xorAll = 0
  let first = 0
  let second = 0
  let lowBit = null
  const push = fields => frames.push({
    index: null, value: null, group: null, output: null, why: null, compare: null,
    xorAll, lowBit, first, second, ...fields,
  })

  push({
    phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until every value has been XOR-ed into one accumulator. Pairs cancel, so only a XOR b is left. The accumulator starts at 0 and the array has ${nums.length} values.`,
    message: 'Start with XOR accumulator 0.',
  })
  nums.forEach((value, index) => {
    xorAll ^= value
    push({
      phase: 'xor', activeLine: 3, index, value,
      why: `Value ${value} at index ${index} is XOR-ed into the accumulator. The accumulator is now ${xorAll}. A value that appears twice cancels itself, so only the two unique values are left.`,
      message: `XOR ${value} into the accumulator, giving ${xorAll}.`,
    })
  })

  lowBit = xorAll & -xorAll
  push({
    phase: 'isolate', activeLine: 4,
    why: `The accumulator is ${xorAll}. Its lowest set bit is ${lowBit}, found by ${xorAll} AND -${xorAll}. The unique values a and b differ at this bit, so one has it set and the other does not.`,
    message: `${xorAll} AND -${xorAll} = ${lowBit}: the lowest bit where the two unique values differ.`,
  })

  nums.forEach((value, index) => {
    const inFirst = (value & lowBit) !== 0
    if (inFirst) first ^= value
    else second ^= value
    const masked = value & lowBit
    push({
      phase: 'partition', activeLine: inFirst ? 7 : 8, index, value,
      group: inFirst ? 'first' : 'second',
      why: `${value} is checked against bit ${lowBit}. ${value} AND ${lowBit} is ${masked}, so ${value} ${inFirst ? 'has' : 'lacks'} that bit and joins the ${inFirst ? 'first' : 'second'} group. That group's XOR now includes ${value}.`,
      compare: {
        left: { label: 'Value AND low bit', value: masked },
        right: { label: 'Zero', value: 0 },
        op: inFirst ? '!=' : '==',
        verdict: inFirst ? 'Not zero, so it goes to the first group.' : 'Zero, so it goes to the second group.',
      },
      message: `${value} ${inFirst ? 'has' : 'lacks'} bit ${lowBit}, so it joins the ${inFirst ? 'first' : 'second'} group.`,
    })
  })

  push({
    phase: 'done', activeLine: 9, output: [first, second],
    why: `The loop stops here because every value has been placed in a group. Each group XOR cancels its pairs, leaving ${first} and ${second} as the two unique values.`,
    message: `Unique values: ${first} and ${second}.`,
  })
  return { input: nums, result: [first, second], frames }
}

export const code = [
  'FUNCTION singleNumber(nums)',
  '  xorAll ← 0',
  '  FOR EACH value IN nums: xorAll ← xorAll XOR value',
  '  lowBit ← xorAll AND (−xorAll)',
  '  first ← 0, second ← 0',
  '  FOR EACH value IN nums',
  '    IF value AND lowBit ≠ 0 THEN first ← first XOR value',
  '    ELSE second ← second XOR value',
  '  RETURN [first, second]',
]

export const python = `def single_number(nums):
    xor_all = 0
    for value in nums:
        xor_all ^= value
    low_bit = xor_all & -xor_all
    first = second = 0
    for value in nums:
        if value & low_bit:
            first ^= value
        else:
            second ^= value
    return [first, second]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 9, 8: 11, 9: 12 }
