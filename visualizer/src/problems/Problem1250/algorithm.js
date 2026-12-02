// Independently written teaching model. The sample arrays are invented for this visualizer.
export const phases = [
  { id: 'start', label: 'Start', description: 'Begin the running gcd at zero.' },
  { id: 'inspect', label: 'Fold in', description: 'Combine the running gcd with the next value.' },
  { id: 'update', label: 'Euclid step', description: 'Replace the pair with its remainder step until the remainder is zero.' },
  { id: 'done', label: 'Result', description: 'Report whether the running gcd reached one.' },
]

export const inputLabel = 'JSON array of 1 to 12 positive integers up to 1000000000'
export const complexity = 'O(n log M) time for n values up to M, with O(1) extra space. The visualizer caps the array at 12 values.'
export const examples = [
  { label: 'Coprime', input: '[6,10,15]' },
  { label: 'Shared factor', input: '[4,8,12]' },
  { label: 'Single', input: '[7]' },
  { label: 'Smallest value', input: '[1]' },
  { label: 'Equal values', input: '[5,5,5]' },
  { label: 'Largest values, coprime', input: '[1000000000,999999999]' },
  { label: 'Long run: 12 values', input: '[2771745,3265036,849812,1187214,1518929,3933355,1641666,4618575,3299371,2711569,4361487,7577109]' },
]

export const code = `function isGoodArray(nums) {
  let g = 0
  for (const x of nums) {
    g = gcd(g, x)
    if (g === 1) return true
  }
  return false
}

function gcd(a, b) {
  while (b !== 0) [a, b] = [b, a % b]
  return a
}`

export const python = `from math import gcd

def is_good_array(nums):
    g = 0
    for x in nums:
        g = gcd(g, x)
        if g == 1:
            return True
    return False`

const at = (source, key) => {
  const index = source.split('\n').findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`Missing solution line: ${key}`)
  return index + 1
}
const CODE_LINE = key => at(code, key)
const PY_LINE = key => at(python, key)

export function parseInput(text) {
  let nums
  try { nums = JSON.parse(text) } catch { throw new Error('Enter a JSON array of integers.') }
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 12) throw new Error('Use a JSON array of 1 to 12 integers.')
  if (nums.some(v => !Number.isInteger(v) || v < 1 || v > 1000000000)) throw new Error('Each value must be an integer from 1 to 1000000000.')
  return nums
}

export function buildTrace(nums) {
  const frames = []
  let g = 0
  const push = (phase, key, pyKey, message, extra = {}) => frames.push({
    phase, activeLine: CODE_LINE(key), pythonLine: PY_LINE(pyKey), message, nums, g, ...extra,
  })

  push('start', 'let g = 0', 'g = 0', `The running gcd starts at 0. A good array needs its gcd to be exactly 1.`, { why: 'Zero is the identity for gcd, so the first value alone sets the running result. The target is exactly 1.', compare: null })
  for (let index = 0; index < nums.length; index++) {
    const x = nums[index]
    let a = g
    let b = x
    push('inspect', 'g = gcd(g, x)', 'g = gcd(g, x)', `Fold in value ${x}: compute gcd(${a}, ${b}).`, { index, a, b, why: 'The gcd of the whole array equals the gcd of the running value and the next value. Folding one value at a time gives the same result with less work.', compare: null })
    while (b !== 0) {
      const remainder = a % b
      a = b
      b = remainder
      push('update', '[a, b] = [b, a % b]', 'g = gcd(g, x)', `Euclid step: the pair becomes (${a}, ${b}). ${b === 0 ? 'The remainder is zero, so the last nonzero value is the gcd.' : `The remainder ${b} carries forward.`}`, { index, a, b, why: 'Each Euclid step keeps the gcd of the pair and shrinks the numbers, so the loop ends after a few steps.', compare: { left: { label: 'Remainder', value: b }, right: { label: 'Zero', value: 0 }, op: b === 0 ? '=' : '≠', verdict: b === 0 ? 'The remainder is zero, so the loop ends.' : 'The remainder is not zero, so the step repeats.' } })
    }
    g = a
    const reached = g === 1
    push('inspect', 'if (g === 1)', 'if g == 1', `The running gcd is now ${g}. ${reached ? 'It reached 1, so a combination of the values can sum to 1.' : 'It is not 1 yet, so the next value is folded in.'}`, { index, a: g, b: null, reached, why: 'Integer weights can combine the values into 1 exactly when their gcd is 1, so reaching 1 settles the question.', compare: { left: { label: 'Running gcd', value: g }, right: { label: 'Target', value: 1 }, op: '=', verdict: reached ? 'The gcd is 1, so the array is good and the scan stops.' : 'The gcd is not 1 yet, so the next value is folded in.' } })
    if (reached) {
      push('done', 'return true', 'return True', `The running gcd reached 1 after value ${index + 1}, so the array is good.`, { index, result: true, why: 'With a running gcd of 1, integer weights exist that sum to 1, which is the definition of a good array.', compare: null })
      return { input: nums, result: true, frames }
    }
  }

  push('done', 'return false', 'return False', `The gcd of all values is ${g}, not 1, so no integer combination sums to 1.`, { index: nums.length, result: false, why: 'Every integer combination of the values is a multiple of their gcd. The scan finished without reaching 1, so none of them can sum to 1.', compare: { left: { label: 'Final gcd', value: g }, right: { label: 'Target', value: 1 }, op: '≠', verdict: 'The gcd is not 1, so the array is not good.' } })
  return { input: nums, result: false, frames }
}
