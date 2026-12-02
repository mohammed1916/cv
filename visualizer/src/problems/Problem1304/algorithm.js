export const phases = [
  { id: 'start', label: 'Start', description: 'Plan to fill n slots with distinct integers whose total is zero.' },
  { id: 'pair', label: 'Add a pair', description: 'Add i and -i; the pair contributes zero to the total and no value repeats.' },
  { id: 'zero', label: 'Add zero', description: 'An odd n leaves one slot, which is filled with 0 without breaking the total.' },
  { id: 'done', label: 'Complete', description: 'Return the n distinct integers.' },
]

export const examples = [
  { label: 'Even count', input: '{"n":4}' },
  { label: 'Odd count', input: '{"n":7}' },
  { label: 'Six values', input: '{"n":6}' },
  { label: 'Single value', input: '{"n":1}' },
  { label: 'Largest n', input: '{"n":50}' },
  { label: 'Long run: 49 values', input: '{"n":49}' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  const n = typeof data === 'number' ? data : data && typeof data === 'object' ? data.n : undefined
  if (!Number.isInteger(n)) throw new Error('Use an object with an integer n, such as {"n":5}.')
  if (n < 1 || n > 50) throw new Error('n must be from 1 to 50 in this visualization.')
  return n
}

export function buildTrace(n) {
  const answer = []
  const snap = (phaseIndex = null) => ({ answer: [...answer], sum: answer.reduce((a, b) => a + b, 0), target: n, phaseIndex })
  const frames = [{ phase: 'start', activeLine: L('const answer = []'), pythonLine: P('answer = []'), snapshot: snap(),
    message: `We need ${n} distinct integers that add up to 0.`,
    why: 'Pairs of opposite numbers cancel, so the total can be zero without searching for values that happen to fit.', compare: null }]
  for (let i = 1; i <= Math.floor(n / 2); i++) {
    const largestUsed = answer.length ? Math.max(...answer) : 0
    answer.push(i, -i)
    frames.push({ phase: 'pair', activeLine: L('answer.push(i, -i)'), pythonLine: P('answer.append(-i)'), snapshot: snap(i),
      message: `Add the pair ${i} and ${-i}. Their sum is 0, and neither value has appeared before.`,
      why: 'The pair i and -i adds zero to the total. Pairs grow in size, so no value repeats across pairs.',
      compare: { left: { label: 'Pair size i', value: i }, right: { label: 'Largest used so far', value: largestUsed }, op: '>',
        verdict: i > largestUsed ? 'Larger than every value used so far, so both new values are distinct.' : 'Not larger, so a value would repeat.' } })
  }
  if (n % 2 === 1) {
    answer.push(0)
    frames.push({ phase: 'zero', activeLine: L('answer.push(0)'), pythonLine: P('answer.append(0)'), snapshot: snap(),
      message: 'n is odd, so add 0 to fill the last slot. Zero is distinct from every pair and adds nothing.',
      why: 'An odd n leaves one slot. Zero adds nothing to the sum and is not the value of any pair, so it fits.', compare: null })
  }
  frames.push({ phase: 'done', activeLine: L('return answer'), pythonLine: P('return answer'), snapshot: snap(),
    message: `Return ${JSON.stringify(answer)}; it holds ${answer.length} values and sums to 0.`, result: answer,
    why: 'Every slot is filled, so the list is complete when its length matches n.',
    compare: { left: { label: 'Values in answer', value: answer.length }, right: { label: 'n', value: n }, op: '=',
      verdict: answer.length === n ? 'The list has exactly n values.' : 'The list is short of n values.' } })
  return { input: n, result: answer, frames }
}

export const code = `function sumZero(n) {
  const answer = []
  for (let i = 1; i <= Math.floor(n / 2); i++) {
    answer.push(i, -i)
  }
  if (n % 2 === 1) answer.push(0)
  return answer
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def sum_zero(n):
    answer = []
    for i in range(1, n // 2 + 1):
        answer.append(i)
        answer.append(-i)
    if n % 2 == 1:
        answer.append(0)
    return answer
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
