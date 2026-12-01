export const phases = [
  { id: 'start', label: 'Start', description: 'Read the values and the number of sign flips still available.' },
  { id: 'inspect', label: 'Sort by value', description: 'Sort ascending so the most negative values, which gain the most from a flip, come first.' },
  { id: 'update', label: 'Flip or fix parity', description: 'Flip negative values while flips remain; then, for an odd leftover, reduce the sum by twice the smallest magnitude.' },
  { id: 'done', label: 'Complete', description: 'Return the resulting sum.' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"nums": [3, -7, -2, 6], "k": 3}.')
  const { nums, k } = input
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 12 || !nums.every(v => Number.isInteger(v) && Math.abs(v) <= 100)) throw new Error('nums is a list of 1 to 12 integers from -100 to 100.')
  if (!Number.isInteger(k) || k < 1 || k > 10) throw new Error('k is an integer from 1 to 10.')
  return { nums, k }
}

export function buildTrace({ nums, k }) {
  const values = [...nums].sort((a, b) => a - b)
  const frames = [{ phase: 'start', activeLine: L('const values = [...nums]'), pythonLine: P('values = sorted'), snapshot: { values: [...nums], flipped: [], remaining: k, sum: null, pointer: -1 }, why: 'We flip the most negative value and repeat until no flips are left or the next value is not negative. A flip turns a negative value positive, so we decide which negatives to flip first.', compare: null, message: `Values ${nums.join(', ')} with ${k} flip${k === 1 ? '' : 's'} available.` }]
  const sorted = [...values]
  frames.push({ phase: 'inspect', activeLine: L('for (let i = 0; i < values.length'), pythonLine: P('for i in range(len(values))'), snapshot: { values: [...sorted], flipped: [], remaining: k, sum: null, pointer: -1 }, why: `Sorted ascending, so the most negative value ${sorted[0]} is first in line; it gains the most from a flip.`, compare: null, message: `Sorted ascending: ${sorted.join(', ')}.` })
  let remaining = k
  const flipped = []
  for (let i = 0; i < sorted.length && remaining > 0 && sorted[i] < 0; i++) {
    const before = sorted[i]
    sorted[i] = -before
    remaining--
    flipped.push(i)
    frames.push({ phase: 'update', activeLine: L('values[i] = -values[i]'), pythonLine: P('values[i] = -values[i]'), snapshot: { values: [...sorted], flipped: [...flipped], remaining, sum: null, pointer: i }, why: `Flipping ${before} to ${-before} raises the sum by ${-2 * before}, so this negative value is worth flipping.`, compare: { left: { label: `Value at ${i}`, value: before }, right: { label: 'Zero', value: 0 }, op: '<', verdict: 'Negative, so flipping it raises the sum.' }, message: `Flip ${before} to ${-before}. ${remaining} flip${remaining === 1 ? '' : 's'} left.` })
  }
  const nextIndex = flipped.length
  const exitReason = remaining === 0 ? 'no flips are left' : nextIndex < sorted.length ? `the next value ${sorted[nextIndex]} is not negative` : 'every value has been checked'
  frames.push({ phase: 'update', activeLine: L('values[i] >= 0) break'), pythonLine: P('break'), snapshot: { values: [...sorted], flipped: [...flipped], remaining, sum: null, pointer: -1 }, why: `The loop stops here because ${exitReason}, so no more values are flipped.`, compare: null, message: `Stop: ${exitReason}.` })
  let total = sorted.reduce((a, b) => a + b, 0)
  if (remaining % 2 === 1) {
    const smallest = Math.min(...sorted.map(v => Math.abs(v)))
    total -= 2 * smallest
    frames.push({ phase: 'update', activeLine: L('if (k % 2 === 1)'), pythonLine: P('if k % 2 == 1'), snapshot: { values: [...sorted], flipped: [...flipped], remaining, sum: total, pointer: -1 }, why: `An odd number of flips (${remaining}) is left over, so one flip must land on a value and lower the sum by twice its magnitude.`, compare: { left: { label: 'Flips left mod 2', value: remaining % 2 }, right: { label: 'Odd check', value: 1 }, op: '===', verdict: 'Odd, so one flip must be spent on the smallest magnitude.' }, message: `One flip is left over. Spending it on the smallest magnitude ${smallest} costs ${2 * smallest}.` })
  }
  const result = total
  frames.push({ phase: 'done', activeLine: L('return total'), pythonLine: P('return total'), snapshot: { values: [...sorted], flipped: [...flipped], remaining, sum: result }, why: `No more steps remain, so the total ${result} of the adjusted values is the answer.`, compare: null, message: `The maximum sum is ${result}.` })
  return { input: { nums, k }, result, frames }
}

export const code = `function largestSumAfterKNegations(nums, k) {
  const values = [...nums].sort((a, b) => a - b)
  for (let i = 0; i < values.length; i++) {
    if (k === 0 || values[i] >= 0) break
    values[i] = -values[i]
    k--
  }
  let total = values.reduce((a, b) => a + b, 0)
  if (k % 2 === 1) total -= 2 * Math.min(...values.map(v => Math.abs(v)))
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def largest_sum_after_k_negations(nums, k):
    values = sorted(nums)
    for i in range(len(values)):
        if k == 0 or values[i] >= 0:
            break
        values[i] = -values[i]
        k -= 1
    total = sum(values)
    if k % 2 == 1:
        total -= 2 * min(abs(v) for v in values)
    return total
`
