// Check every index pair i < j against the two inequalities and count the perfect index pairs.
const lineOf = (lines, text) => lines.findIndex(line => line.includes(text)) + 1

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Array.isArray(input.nums)) throw new Error('Use an object with nums.')
  const { nums } = input
  if (nums.length < 2 || nums.length > 12) throw new Error('nums has 2 to 12 integers for the visualization.')
  if (!nums.every(v => Number.isInteger(v) && Math.abs(v) <= 50)) throw new Error('Each value is an integer from -50 to 50.')
  return { nums }
}

export function buildTrace({ nums }) {
  const frames = []
  let count = 0
  frames.push({ pythonLine: lineOf(PY_LINES, 'count = 0'), phase: 'start', activeLine: L('start with no pairs'), pair: null, verdict: null, count: 0, message: 'No perfect index pairs found yet.' })
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const a = nums[i]
      const b = nums[j]
      const lowDiff = Math.min(Math.abs(a - b), Math.abs(a + b))
      const highDiff = Math.max(Math.abs(a - b), Math.abs(a + b))
      const lowAbs = Math.min(Math.abs(a), Math.abs(b))
      const highAbs = Math.max(Math.abs(a), Math.abs(b))
      const perfect = lowDiff <= lowAbs && highDiff >= highAbs
      if (perfect) count++
      frames.push({ pythonLine: lineOf(PY_LINES, 'if min('), phase: 'check', activeLine: L('check the two inequalities'), pair: [i, j], values: [a, b], verdict: perfect, count,
        message: `Pair (${i}, ${j}) = (${a}, ${b}): min ${lowDiff} <= ${lowAbs} and max ${highDiff} >= ${highAbs} is ${perfect ? 'true' : 'false'}.` })
    }
  }
  frames.push({ pythonLine: lineOf(PY_LINES, 'return count'), phase: 'done', activeLine: L('report how many perfect'), pair: null, verdict: null, count, message: `${count} perfect index pair${count === 1 ? '' : 's'}.` })
  return { input: { nums }, result: count, frames }
}

export const code = `count the perfect index pairs
  start with no pairs
  for each index pair i less than j
    let a and b be the two values
    check the two inequalities on their absolute values and sums
    if perfect then add one to the count
  report how many perfect index pairs there are`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def count_perfect_pairs(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            a, b = nums[i], nums[j]
            if min(abs(a - b), abs(a + b)) <= min(abs(a), abs(b)) and \\
               max(abs(a - b), abs(a + b)) >= max(abs(a), abs(b)):
                count += 1
    return count`
const PY_LINES = python.split('\n')
