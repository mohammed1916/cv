// Reading used here: the string must contain the binary spelling of every whole number from 1 to n as a contiguous
// piece. Checking each number in turn and stopping at the first missing spelling settles the answer.
// The visualization caps the string at 40 characters and n at 64 so every number can be shown.
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with s and n.')
  const { s, n } = input
  if (typeof s !== 'string' || s.length < 1 || s.length > 40 || !/^[01]+$/.test(s)) throw new Error('s is a string of 1 to 40 binary digits.')
  if (!Number.isInteger(n) || n < 1 || n > 64) throw new Error('n is an integer from 1 to 64.')
  return { s, n }
}

// The binary spelling of a positive whole number, with no leading zeros.
export const spell = value => value.toString(2)

export function buildTrace({ s, n }) {
  const frames = []
  let answer = true
  const base = { s, n }
  frames.push({ ...base, phase: 'start', activeLine: L('for each number i from 1 to n'), pythonLine: PY('for i in range(1, n + 1)'), current: null, bits: null, found: null, position: -1, checked: 0,
    why: 'Every number from 1 to n has to appear somewhere in the string, so the numbers are checked one at a time.',
    message: `The string has ${s.length} digits. The task is to find each number from 1 to ${n} written in binary inside it.` })
  for (let i = 1; i <= n; i += 1) {
    const bits = spell(i)
    const position = s.indexOf(bits)
    const found = position >= 0
    frames.push({ ...base, phase: 'check', activeLine: L('look for its spelling in the string'), pythonLine: PY('if bin(i)[2:] not in s'), current: i, bits, found: null, position: found ? position : -1, checked: i - 1,
      why: `The number ${i} is written as ${bits} in binary, so that exact run of digits must appear in the string.`,
      compare: { left: { label: `Spelling of ${i}`, value: bits }, right: { label: 'Found in the string', value: found ? 'yes' : 'no' }, op: found ? '=' : '!=', verdict: found ? `Found at position ${position + 1}.` : 'Not found, so the answer is no.' },
      message: found ? `${i} appears in the string as ${bits}.` : `${i} does not appear in the string as ${bits}.` })
    if (!found) {
      answer = false
      frames.push({ ...base, phase: 'missing', activeLine: L('if it is missing'), pythonLine: PY('return False'), current: i, bits, found: false, position: -1, checked: i, why: 'One missing spelling already decides the answer, so the rest need no checking.', message: `${bits} is missing, so the answer is no.` })
      break
    }
    frames.push({ ...base, phase: 'found', activeLine: L('look for its spelling in the string'), pythonLine: PY('if bin(i)[2:] not in s'), current: i, bits, found: true, position, checked: i,
      why: 'A found spelling is kept as evidence. The check moves on to the next number.',
      message: `Good, ${bits} sits at position ${position + 1}. ${i === n ? 'That was the last number.' : `Next is ${i + 1}.`}` })
  }
  if (answer) frames.push({ ...base, phase: 'done', activeLine: L('when every number was found'), pythonLine: PY('return True'), current: null, bits: null, found: true, position: -1, checked: n, why: 'Every number was found, so no spelling is missing.', message: `All numbers from 1 to ${n} appear in the string. The answer is yes.` })
  return { input: { s, n }, result: answer, frames }
}

export const code = `check whether every number from 1 to n appears in binary inside s
  for each number i from 1 to n
    bits = binary spelling of i
    look for its spelling in the string
    if it is missing: the answer is no, stop
  when every number was found: the answer is yes`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def query_string(s, n):
    for i in range(1, n + 1):
        if bin(i)[2:] not in s:
            return False
    return True
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}

// Brute-force reference used by the tests: test every number directly against the string.
export function bruteForce(s, n) {
  for (let i = 1; i <= n; i += 1) if (!s.includes(i.toString(2))) return false
  return true
}
