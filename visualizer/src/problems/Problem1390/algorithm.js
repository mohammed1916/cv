export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use a JSON object with nums.')
  const { nums } = input
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 20) throw new Error('nums must be an array of 1 to 20 numbers.')
  if (nums.some(v => !Number.isInteger(v) || v < 1 || v > 10000)) throw new Error('Each number must be an integer from 1 to 10000.')
  return { nums }
}

export function buildTrace({ nums }) {
  let total = 0
  const qualifies = []
  const frames = [{ phase: 'start', pythonLine: 2, activeLine: L('let total = 0'), index: -1, total, qualifies: [], message: 'Check each number for exactly four divisors.',
    why: 'The running total must start at zero so that only the qualifying numbers contribute to it.', compare: null }]
  nums.forEach((value, index) => {
    const divisors = []
    for (let d = 1; d * d <= value; d++) {
      if (value % d === 0) {
        divisors.push(d)
        if (d * d !== value) divisors.push(value / d)
      }
    }
    const ok = divisors.length === 4
    if (ok) {
      total += divisors.reduce((acc, d) => acc + d, 0)
      qualifies.push(index)
    }
    frames.push({ phase: 'number', divisors: [...divisors].sort((a, b) => a - b), pythonLine: ok ? 13 : 12, activeLine: L('if (divisors.length === 4)'), index, total, qualifies: qualifies.slice(), message: `${value} has ${divisors.length} divisors${ok ? ', so its divisor sum is added.' : ', so it is skipped.'}`,
      why: ok
        ? `${value} has exactly four divisors, so its divisors (summing to ${divisors.reduce((acc, d) => acc + d, 0)}) join the total.`
        : `${value} has ${divisors.length} divisor(s), which is not four, so the total is left unchanged.`,
      compare: { left: { label: 'Divisor count', value: divisors.length }, right: { label: 'Required count', value: 4 }, op: '=', verdict: ok ? 'The counts match, so the divisor sum is added.' : 'The counts differ, so this number is skipped.' } })
  })
  frames.push({ phase: 'done', pythonLine: 14, activeLine: L('return total'), index: -1, total, qualifies: qualifies.slice(), message: `The total is ${total}.`,
    why: 'Every number has been checked, so the running total is the sum over all qualifying numbers.', compare: null })
  return { input: { nums }, result: total, qualifies, frames }
}

const CODE = [
  'function sumFourDivisors(nums) {',
  '  let total = 0',
  '  for (const value of nums) {',
  '    const divisors = []',
  '    for (let d = 1; d * d <= value; d++) {',
  '      if (value % d === 0) {',
  '        divisors.push(d)',
  '        if (d * d !== value) divisors.push(value / d)',
  '      }',
  '    }',
  '    if (divisors.length === 4) total += divisors.reduce((a, b) => a + b, 0)',
  '  }',
  '  return total',
  '}',
]
export const code = CODE.map((text, index) => ({ line: index + 1, text }))
const L = s => CODE.findIndex(text => text.includes(s)) + 1

export const python = `def sum_four_divisors(nums):
    total = 0
    for value in nums:
        divisors = []
        d = 1
        while d * d <= value:
            if value % d == 0:
                divisors.append(d)
                if d * d != value:
                    divisors.append(value // d)
            d += 1
        if len(divisors) == 4:
            total += sum(divisors)
    return total
`
