// Single pass over the sorted numbers: every gap between the previous covered value and the
// next number is a missing range, and a final check covers the tail up to upper.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set prev to lower − 1, the value just before the range.' },
  { id: 'scan', label: 'Read number', description: 'Take the next number from the sorted list.' },
  { id: 'skip', label: 'Below range', description: 'The number is below lower, so it cannot close a gap. Move on.' },
  { id: 'stop', label: 'Above range', description: 'The number is above upper, and later numbers are larger, so stop scanning.' },
  { id: 'gap', label: 'Record gap', description: 'There are missing integers between prev and the number. Record that range.' },
  { id: 'advance', label: 'Advance prev', description: 'The number is covered, so it becomes prev.' },
  { id: 'tail', label: 'Tail gap', description: 'Integers after the last covered value, up to upper, are missing. Record that range.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded range.' },
]

// Input is a JSON object {"nums": [...], "lower": n, "upper": n}.
// Structural checks are enforced here. The official numeric bounds for this problem are
// UNVERIFIED (the local statement is paid-only and not in local-reference), so they are not enforced.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"nums":[2,5],"lower":1,"upper":6}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object.')
  const { nums, lower, upper } = data
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (!Number.isInteger(lower) || !Number.isInteger(upper)) throw new Error('lower and upper must be integers.')
  if (lower > upper) throw new Error('lower must not be greater than upper.')
  nums.forEach((value, index) => {
    if (!Number.isInteger(value)) throw new Error(`nums[${index}] must be an integer.`)
    if (index > 0 && nums[index - 1] >= value) throw new Error('nums must be strictly ascending.')
  })
  return { nums: Object.freeze([...nums]), lower, upper }
}

export function formatRange(low, high) {
  return low === high ? String(low) : `${low}->${high}`
}

export function buildTrace({ nums, lower, upper }) {
  const frames = []
  const result = []
  let prev = lower - 1
  const push = fields => frames.push({ nums, lower, upper, prev, num: null, gap: null, ranges: [...result], index: null, result: null, why: '', compare: null, ...fields })

  push({ phase: 'init', activeLine: 3, why: `Starting prev at lower − 1 = ${prev} means the first gap is measured from lower = ${lower}.`, message: `prev = lower − 1 = ${prev}.` })
  for (let index = 0; index < nums.length; index++) {
    const num = nums[index]
    push({ phase: 'scan', activeLine: 4, index, num, why: `Take ${num} from the sorted list. It is compared with lower = ${lower} and upper = ${upper} before it can change anything.`, message: `Read ${num}.` })
    if (num < lower) {
      push({ phase: 'skip', activeLine: 5, index, num, why: `${num} is below lower = ${lower}, so it lies outside the range and cannot close a gap.`, compare: { left: { label: 'num', value: num }, right: { label: 'lower', value: lower }, op: '<', verdict: 'Below the range, so skip it.' }, message: `${num} < ${lower}: skip it.` })
      continue
    }
    if (num > upper) {
      push({ phase: 'stop', activeLine: 6, index, num, why: `The loop stops here because ${num} is above upper = ${upper}, and the list is ascending, so every later number is larger still.`, compare: { left: { label: 'num', value: num }, right: { label: 'upper', value: upper }, op: '>', verdict: 'Above the range, so stop.' }, message: `${num} > ${upper}: stop scanning.` })
      break
    }
    if (num > prev + 1) {
      const gap = { low: prev + 1, high: num - 1 }
      result.push(formatRange(gap.low, gap.high))
      push({ phase: 'gap', activeLine: 7, index, num, gap, why: `${num} is more than one past prev = ${prev}, so the integers ${gap.low} to ${gap.high} are absent from the list.`, compare: { left: { label: 'num', value: num }, right: { label: 'prev + 1', value: prev + 1 }, op: '>', verdict: 'Larger, so integers between are missing.' }, message: `Missing ${gap.low} to ${gap.high}: record ${formatRange(gap.low, gap.high)}.` })
    }
    prev = num
    push({ phase: 'advance', activeLine: 8, index, num, why: `${num} is in the list, so everything up to ${num} is covered and prev moves to ${num}.`, message: `${num} is covered, so prev = ${prev}.` })
  }
  if (prev < upper) {
    const gap = { low: prev + 1, high: upper }
    result.push(formatRange(gap.low, gap.high))
    push({ phase: 'tail', activeLine: 9, gap, why: `The scan is over with prev = ${prev} below upper = ${upper}, so ${gap.low} to ${upper} are missing.`, compare: { left: { label: 'prev', value: prev }, right: { label: 'upper', value: upper }, op: '<', verdict: 'Smaller, so the tail is missing.' }, message: `Missing ${gap.low} to ${upper}: record ${formatRange(gap.low, gap.high)}.` })
  }
  push({ phase: 'done', activeLine: 10, result: [...result], why: `Every recorded range is returned in ascending order: ${result.length} in total.`, message: `Done: ${result.length} missing range${result.length === 1 ? '' : 's'}.` })
  return { input: { nums, lower, upper }, result: [...result], frames }
}

export const code = [
  'FUNCTION findMissingRanges(nums, lower, upper)',
  '  result ← empty list',
  '  prev ← lower − 1',
  '  FOR EACH num IN nums',
  '    IF num < lower THEN continue',
  '    IF num > upper THEN break',
  '    IF num > prev + 1 THEN ADD range(prev + 1, num − 1) TO result',
  '    prev ← num',
  '  IF prev < upper THEN ADD range(prev + 1, upper) TO result',
  '  RETURN result',
]

export const python = `def find_missing_ranges(nums, lower, upper):
    result = []
    prev = lower - 1
    for num in nums:
        if num < lower:
            continue
        if num > upper:
            break
        if num > prev + 1:
            result.append(format_range(prev + 1, num - 1))
        prev = num
    if prev < upper:
        result.append(format_range(prev + 1, upper))
    return result

def format_range(low, high):
    return str(low) if low == high else f"{low}->{high}"`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 10, 8: 11, 9: 13, 10: 14 }
