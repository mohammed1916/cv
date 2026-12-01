export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with no open starting positions.' },
  { id: 'scan', label: 'Scan right', description: 'Look at the next right end. Starts whose value is larger than it are closed.' },
  { id: 'close', label: 'Close start', description: 'A start closes here. Its valid subarrays end just before this position.' },
  { id: 'push', label: 'Open start', description: 'The current position opens as a new start, since it is at least as large as the starts still open.' },
  { id: 'done', label: 'Complete', description: 'The total of all closed counts is the answer.' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.nums)) {
    throw new Error('Use an object with a nums array, for example {"nums":[2,5,1]}.')
  }
  const { nums } = data
  if (nums.length < 1 || nums.length > 40) throw new Error('nums must have 1 to 40 values.')
  if (!nums.every(v => Number.isInteger(v) && v >= 0 && v <= 1000)) throw new Error('Each value must be an integer from 0 to 1000.')
  return { nums }
}

export const code = `function countValidSubarrays(nums) {
  const stack = []
  let total = 0
  for (let right = 0; right <= nums.length; right++) {
    while (stack.length && (right === nums.length || nums[stack[stack.length - 1]] > nums[right])) {
      const start = stack.pop()
      total += right - start
    }
    if (right < nums.length) stack.push(right)
  }
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def count_valid(nums):
    stack, total = [], 0
    for right in range(len(nums) + 1):
        while stack and (right == len(nums) or nums[stack[-1]] > nums[right]):
            start = stack.pop()
            total += right - start
        if right < len(nums):
            stack.append(right)
    return total`


const LINE = { start: 2, scan: 4, close: 6, push: 9, done: 11 }
const PYLINE = { start: 2, scan: 3, close: 5, push: 8, done: 9 }

export function buildTrace(input) {
  const { nums } = input
  const n = nums.length
  const frames = []
  const stack = []
  let total = 0
  const closed = []

  const frame = (phase, activeLine, message, right, why = '', compare = null) => frames.push({
    phase, activeLine, pythonLine: PYLINE[phase], message, why, compare,
    snapshot: { nums, right, stack: [...stack], total, closed: [...closed] },
  })

  frame('start', LINE.start, 'No starts are open and the total is 0. A start is a left end whose subarrays are still valid.', -1,
    `We do this step and repeat it until the right boundary has passed the last value. Each right boundary adds the valid subarrays that end just before it. No start is open yet, so the total is 0.`)
  for (let right = 0; right <= n; right++) {
    const atEnd = right === n
    frame('scan', LINE.scan, atEnd
      ? 'The array has ended, so every remaining start closes at the end boundary.'
      : `Next right boundary: value ${nums[right]} at position ${right}.`, right,
      atEnd
        ? `The loop has reached the end boundary at ${n}. Every start still open closes here, so the subarrays that run to the last position are counted.`
        : `Look at position ${right} with value ${nums[right]}. Any open start whose value is larger than ${nums[right]} can no longer extend past this position, so it has to close.`)
    while (stack.length && (atEnd || nums[stack[stack.length - 1]] > nums[right])) {
      const start = stack.pop()
      const count = right - start
      total += count
      closed.push({ start, count })
      frame('close', LINE.close, atEnd
        ? `Start ${start} closes at the end. Its ${count} subarrays run to the last position.`
        : `Start ${start} (value ${nums[start]}) closes at ${right}, where ${nums[right]} is smaller. Its ${count} valid subarrays are counted.`, right,
        atEnd
          ? `Start ${start} has no smaller value to its right, so its ${count} subarrays are all valid. The stack top is removed and ${count} is added to the total.`
          : `Start ${start} is closed because its value ${nums[start]} is larger than ${nums[right]}. Its valid subarrays end just before position ${right}: ${count} of them, which are added to the total.`,
        atEnd ? null : { left: { label: `Open start value`, value: nums[start] }, right: { label: 'Value at right', value: nums[right] }, op: '>', verdict: 'Larger, so this start closes.' })
    }
    if (!atEnd) {
      stack.push(right)
      frame('push', LINE.push, `Position ${right} opens as a start. Open starts now hold values in nondecreasing order.`, right,
        `Nothing open is larger than ${nums[right]} now, so position ${right} can start new subarrays. It is pushed to the stack and waits for a smaller value to close it.`)
    }
  }
  frame('done', LINE.done, `All closes added up to ${total} valid subarrays.`, n,
    `The loop stops here because the right boundary has reached the end of the array, and every start has been closed. Backtrack over the closed counts: they add up to ${total} valid subarrays.`)
  return { input, result: total, frames }
}
