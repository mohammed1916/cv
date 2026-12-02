export const phases = [
  { id: 'start', label: 'Start', description: 'Look for a split n = a + b where neither part contains the digit 0.' },
  { id: 'try', label: 'Try a', description: 'Try a candidate a, which sets b = n - a.' },
  { id: 'reject', label: 'Contains zero', description: 'a or b has a 0 digit, so this split is not allowed.' },
  { id: 'accept', label: 'No-zero split', description: 'Neither a nor b contains a 0 digit, so this split is the answer.' },
  { id: 'done', label: 'Complete', description: 'Return the two no-zero integers.' },
]

export const examples = [
  { label: "Zero in the complement", input: "{\"n\":101}" },
  { label: "Small n", input: "{\"n\":4}" },
  { label: "Largest n", input: "{\"n\":10000}" },
  { label: "Long run: many zeros", input: "{\"n\":9079}" },
]

export function parseInput(text) {
  let data
  try { data = JSON.parse(text) } catch { throw new Error('Use a whole number n, or an object such as {"n":1010}.') }
  const n = typeof data === 'number' ? data : data && typeof data === 'object' ? data.n : undefined
  if (!Number.isInteger(n)) throw new Error('Use a whole number n, or an object such as {"n":1010}.')
  if (n < 2 || n > 10000) throw new Error('n must be from 2 to 10000 in this visualization.')
  return n
}

const hasZero = x => String(x).includes('0')

export function buildTrace(n) {
  const frames = [{ phase: 'start', activeLine: L('for (let a = 1'), pythonLine: P('for a in range'), snapshot: { n, a: null, b: null },
    why: 'Any split works as long as neither part has a zero digit, so the search can begin with the smallest first part and move up.', compare: null,
    message: `Find a + b = ${n} where neither a nor b contains the digit 0.` }]
  let answer = null
  for (let a = 1; a < n; a++) {
    const b = n - a
    frames.push({ phase: 'try', activeLine: L('const b = n - a'), pythonLine: P('b = n - a'), snapshot: { n, a, b },
      why: 'Fixing a sets b to n minus a, so the two parts always add to n. Only the zero-digit test can reject the pair.', compare: { left: { label: 'a + b', value: a + b }, right: { label: 'n', value: n }, op: '=', verdict: 'The parts add to n, so only the zero-digit test is left to check.' },
      message: `Try a = ${a} and b = ${b}.` })
    if (!hasZero(a) && !hasZero(b)) {
      answer = [a, b]
      frames.push({ phase: 'accept', activeLine: L('return [a, b]'), pythonLine: P('return [a, b]'), snapshot: { n, a, b, ok: true },
        why: 'Neither part contains the digit 0, so this split meets the rule and the search can stop.', compare: { left: { label: 'Parts with a zero digit', value: (hasZero(a) ? 1 : 0) + (hasZero(b) ? 1 : 0) }, right: { label: 'Allowed', value: 0 }, op: '=', verdict: 'No part has a zero digit, so the split is accepted.' },
        message: `${a} and ${b} have no 0 digit, so the split works.` })
      break
    }
    frames.push({ phase: 'reject', activeLine: L('if (!hasZero'), pythonLine: P('if "0" not in'), snapshot: { n, a, b, ok: false },
      why: 'A zero digit in either part breaks the rule, so this split cannot be the answer and the next first part is tried.', compare: { left: { label: 'Parts with a zero digit', value: (hasZero(a) ? 1 : 0) + (hasZero(b) ? 1 : 0) }, right: { label: 'Allowed', value: 0 }, op: '=', verdict: 'A part has a zero digit, so this split is rejected.' },
      message: `${hasZero(a) ? `${a} contains 0` : `${b} contains 0`}, so try the next a.` })
  }
  frames.push({ phase: 'done', activeLine: L('return [a, b]'), pythonLine: P('return [a, b]'), snapshot: { n, a: answer?.[0] ?? null, b: answer?.[1] ?? null },
    why: 'The first valid split has been found, so it is the answer.', compare: null,
    message: `Return [${answer.join(', ')}].`, result: answer })
  return { input: n, result: answer, frames }
}

export const code = `function getNoZeroIntegers(n) {
  for (let a = 1; a < n; a++) {
    const b = n - a
    if (!hasZero(a) && !hasZero(b)) return [a, b]
  }
  return []
}

function hasZero(x) {
  return String(x).includes('0')
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def get_no_zero_integers(n):
    for a in range(1, n):
        b = n - a
        if "0" not in str(a) and "0" not in str(b):
            return [a, b]
    return []
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
