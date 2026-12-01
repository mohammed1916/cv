export const phases = [
  { id: 'start', label: 'Start', description: 'Hold both strings and prepare to compare their concatenations.' },
  { id: 'check', label: 'Check order', description: 'Both concatenation orders must match before a shared base can exist.' },
  { id: 'euclid', label: 'Reduce lengths', description: 'Run Euclid on the two lengths; the last nonzero value is the block length.' },
  { id: 'done', label: 'Complete', description: 'Return the block prefix, or the empty string when no base exists.' },
]

export const code = `function repeatedBase(first, second) {
  if (first + second !== second + first) return ""
  let a = first.length
  let b = second.length
  while (b !== 0) {
    [a, b] = [b, a % b]
  }
  return first.slice(0, a)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def repeated_base(first, second):
    if first + second != second + first:
        return ""
    a, b = len(first), len(second)
    while b != 0:
        a, b = b, a % b
    return first[0:a]
`

const codeLine = key => code.findIndex(line => line.text.includes(key)) + 1
const pythonLine = key => python.split('\n').findIndex(line => line.includes(key)) + 1

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"first": "ABAB", "second": "AB"}.')
  const { first, second } = input
  const valid = s => typeof s === 'string' && s.length >= 1 && s.length <= 40 && /^[A-Z]+$/.test(s)
  if (!valid(first) || !valid(second)) throw new Error('first and second must be uppercase letters, 1 to 40 characters each.')
  return { first, second }
}

export function buildTrace({ first, second }) {
  const frames = []
  let a = first.length
  let b = second.length
  const push = (phase, key, message, pyKey = key, extra = {}) => frames.push({
    phase,
    activeLine: codeLine(key),
    pythonLine: pythonLine(pyKey),
    message,
    state: { first, second, a, b, joinedFirst: first + second, joinedSecond: second + first },
    ...extra,
  })

  push('start', 'function repeatedBase', `Compare "${first}" and "${second}" by building both joined orders.`, 'def repeated_base', {
    why: `We do this step and repeat it until the two lengths reach 0 with Euclid. First, test whether "${first}" and "${second}" share one block by building both joined orders.`,
  })
  const joinedFirst = first + second
  const joinedSecond = second + first
  if (joinedFirst !== joinedSecond) {
    push('check', 'first + second !== second + first', `"${joinedFirst}" differs from "${joinedSecond}", so no shared repeating base exists.`, 'if first + second', {
      why: `The two joined orders differ, so the strings cannot be built from one repeating block. The comparison fails at this step.`,
      compare: { left: { label: 'first + second', value: joinedFirst }, right: { label: 'second + first', value: joinedSecond }, op: '!==', verdict: 'Different, so no shared base exists.' },
    })
    push('done', 'return ""', 'Return the empty string.', 'return ""', {
      why: `The check stops here before Euclid starts, because no base exists. The answer is the empty string.`,
    })
    return { input: { first, second }, result: '', frames }
  }
  push('check', 'first + second !== second + first', `Both orders give "${joinedFirst}", so a shared base exists.`, 'if first + second', {
    why: `The two joined orders match, so both strings are built from one common block. Euclid can now find the largest such block.`,
    compare: { left: { label: 'first + second', value: joinedFirst }, right: { label: 'second + first', value: joinedSecond }, op: '===', verdict: 'Equal, so a shared base exists.' },
  })

  push('euclid', 'let a = first.length', `Start with lengths ${a} and ${b}.`, 'a, b = len(first)', {
    why: `Euclid works on the two lengths. Start with a = ${a} and b = ${b}; the loop repeats until b reaches 0.`,
  })
  while (b !== 0) {
    const remainder = a % b
    const nextA = b
    a = nextA
    b = remainder
    push('euclid', '[a, b] = [b, a % b]', `Remainder step leaves lengths ${a} and ${b}.`, 'a, b = b, a % b', {
      why: `The loop repeats: a is replaced by the old b, and b becomes the remainder ${remainder}. The lengths are now ${a} and ${b}.`,
      compare: { left: { label: 'Remaining b', value: b }, right: { label: 'Zero', value: 0 }, op: b !== 0 ? '!==' : '===', verdict: b !== 0 ? 'Not zero, so the loop repeats.' : 'Zero, so the loop stops.' },
    })
  }
  push('euclid', 'while (b !== 0)', `The loop stops: b is 0, so the block length is ${a}.`, 'while b != 0', {
    why: `The loop stops here because b is 0. The last nonzero length, ${a}, divides both original lengths, so it is the largest block length.`,
  })
  const block = first.slice(0, a)
  push('done', 'return first.slice(0, a)', `The longest block has length ${a}: "${block}".`, 'return first[0:a]', {
    why: `The block is the first ${a} letters of "${first}", which is "${block}". Repeating it gives both strings.`,
  })
  return { input: { first, second }, result: block, frames }
}

export const inputLabel = 'Object with first and second strings'
export const complexity = 'O(n + m) to build and compare the joined strings, plus O(log) Euclid steps on the lengths.'
export const examples = [
  { label: 'Shared base', input: '{"first": "XYXYXY", "second": "XY"}' },
  { label: 'No base', input: '{"first": "PQR", "second": "PQ"}' },
  { label: 'Single letter', input: '{"first":"A","second":"A"}' },
  { label: 'Longest input, forty letters', input: '{"first":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","second":"AAAAAAAAAAAAAAAAAAAA"}' },
  { label: 'Long run: repeated block', input: '{"first":"CBCBCBCBCBCBCBCBCBCBCBCBCBCBCBCBCBCBCBCB","second":"CBCBCBCBCBCBCBCBCBCBCBCB"}' },
]
