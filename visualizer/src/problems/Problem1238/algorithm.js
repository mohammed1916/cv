export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with n and start, such as {"n":2,"start":3}.')
  const { n, start } = input
  if (!Number.isInteger(n) || n < 1 || n > 6) throw new Error('n must be an integer from 1 to 6.')
  if (!Number.isInteger(start) || start < 0 || start >= 2 ** n) throw new Error(`start must be an integer from 0 to ${2 ** n - 1}.`)
  return { n, start }
}

// Each line of JavaScript is paired with the Python line on the same row.
const LINES = [
  ['function circularPermutation(n, start) {', 'def circular_permutation(n, start):'],
  ['  const size = 2 ** n', '    size = 1 << n'],
  ['  const answer = []', '    answer = []'],
  ['  for (let index = 0; index < size; index++) {', '    for index in range(size):'],
  ['    const gray = index ^ (index >> 1)', '        gray = index ^ (index >> 1)'],
  ['    answer.push(start ^ gray)', '        answer.append(start ^ gray)'],
  ['  }', ''],
  ['  return answer', '    return answer'],
  ['}', ''],
]
const codeLines = LINES.map(([js]) => js)
export const code = codeLines.map((text, index) => ({ line: index + 1, text }))
const L = s => codeLines.findIndex(c => c.includes(s)) + 1
export const python = LINES.map(([, py]) => py).join('\n')
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function buildTrace({ n, start }) {
  const size = 2 ** n
  const answer = []
  const frames = [{ phase: 'size', activeLine: L('const size'), pythonLine: P('size = 1 << n'), index: -1, gray: null, answer: [], message: `There are ${size} numbers with ${n} bits.`,
    why: `With ${n} bits there are ${size} codes, so the answer needs exactly that many entries before the loop can finish.`, compare: null }]
  for (let index = 0; index < size; index++) {
    const gray = index ^ (index >> 1)
    frames.push({ phase: 'gray', activeLine: L('const gray'), pythonLine: P('gray = index ^'), index, gray, answer: [...answer], message: `Gray code of ${index} is ${gray.toString(2).padStart(n, '0')}.`,
      why: 'The reflected Gray code of this index differs from the previous index in exactly one bit, which is what keeps neighbours one bit apart.', compare: null })
    answer.push(start ^ gray)
    frames.push({ phase: 'append', activeLine: L('answer.push'), pythonLine: P('answer.append'), index, gray, answer: [...answer], message: `Append ${start} XOR ${gray} = ${start ^ gray}.`,
      why: `XOR with ${start} moves this code to its shifted position. XOR changes the same bits, so the single-bit gap to the neighbour is kept.`,
      compare: { left: { label: 'Entries so far', value: answer.length }, right: { label: 'Size', value: size }, op: '<', verdict: answer.length < size ? 'Fewer entries than codes, so the loop goes on.' : 'Every code has an entry, so the loop ends.' } })
  }
  frames.push({ phase: 'done', activeLine: L('return answer'), pythonLine: P('return answer'), index: -1, gray: null, answer: [...answer], message: `Circular order starting at ${start}. Each step, including the wrap-around, changes one bit.`,
    why: 'Every code has been shifted and recorded, so the list is complete and the last entry wraps back to the first with one bit changed.',
    compare: { left: { label: 'Entries', value: answer.length }, right: { label: 'Size', value: size }, op: '=', verdict: 'The answer covers every code once.' } })
  return { input: { n, start }, result: answer, frames }
}
