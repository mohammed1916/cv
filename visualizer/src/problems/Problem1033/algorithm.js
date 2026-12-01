export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object with three stone positions a, b and c.')
  const { a, b, c } = data
  const values = [a, b, c]
  if (values.some(v => !Number.isInteger(v) || v < 1 || v > 30)) throw new Error('Positions are integers from 1 to 30.')
  if (new Set(values).size !== 3) throw new Error('The three positions must be distinct.')
  return { a, b, c }
}

// Each line of JavaScript is paired with the Python line on the same row.
const LINES = [
  ['function movingStonesUntilConsecutive(a, b, c) {', 'def moving_stones_until_consecutive(a, b, c):'],
  ['  const [x, y, z] = [a, b, c].sort((p, q) => p - q)', '    x, y, z = sorted([a, b, c])'],
  ['  let minimum = 2', '    lowest = 2'],
  ['  if (z - x === 2) minimum = 0', '    if z - x == 2: lowest = 0'],
  ['  else if (y - x <= 2 || z - y <= 2) minimum = 1', '    elif y - x <= 2 or z - y <= 2: lowest = 1'],
  ['  const maximum = z - x - 2', '    highest = z - x - 2'],
  ['  return [minimum, maximum]', '    return [lowest, highest]'],
  ['}', ''],
]
const codeLines = LINES.map(([js]) => js)
export const code = codeLines.map((text, index) => ({ line: index + 1, text }))
const L = s => codeLines.findIndex(c => c.includes(s)) + 1
export const python = LINES.map(([, py]) => py).join('\n')
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function buildTrace(input) {
  const [x, y, z] = [input.a, input.b, input.c].sort((p, q) => p - q)
  const minimum = z - x === 2 ? 0 : (y - x <= 2 || z - y <= 2 ? 1 : 2)
  const maximum = z - x - 2
  const frames = [
    { phase: 'start', pythonLine: P('x, y, z = sorted'), activeLine: L('const [x, y, z]'), stones: [x, y, z], minimum: null, maximum: null, why: `We sort the stones and count gaps once; there is no loop to repeat. Sorting puts the outer stones at ${x} and ${z}, so every gap is measured from them.`, compare: null, message: `Stones sorted: ${x}, ${y}, ${z}.` },
    { phase: 'minimum', pythonLine: P(minimum === 0 ? 'lowest = 0' : minimum === 1 ? 'lowest = 1' : 'lowest = 2'), activeLine: L(minimum === 0 ? 'minimum = 0' : minimum === 1 ? 'minimum = 1' : 'let minimum = 2'), stones: [x, y, z], minimum, maximum: null, why: `The minimum depends on the gaps. The outer span is ${z - x}. ${minimum === 0 ? 'The stones already fill the span, so no move is needed.' : minimum === 1 ? `One gap is at most 2 (gaps ${y - x} and ${z - y}), so one move can close it.` : `Both gaps (${y - x} and ${z - y}) are wider than 2, so it takes two moves.`}`, compare: { left: { label: 'Outer span', value: z - x }, right: { label: 'Consecutive span', value: 2 }, op: z - x === 2 ? '=' : '!=', verdict: z - x === 2 ? 'The span is 2, so the minimum is 0.' : 'Not 2, so at least one move is needed.' }, message: `Minimum moves: ${minimum}.` },
    { phase: 'maximum', pythonLine: P('highest = z'), activeLine: L('const maximum'), stones: [x, y, z], minimum, maximum, why: `The maximum is reached by moving one stone at a time into the empty spots. The span is ${z - x}, so there are ${maximum} empty spots between the outer stones, and each move fills one.`, compare: null, message: `Maximum moves: ${maximum}. Each move can shrink the span by exactly one.` },
    { phase: 'done', pythonLine: P('return [lowest'), activeLine: L('return [minimum'), stones: [x, y, z], minimum, maximum, why: `We stop here: no step is left. The answer is minimum ${minimum} and maximum ${maximum}.`, compare: null, message: `Answer: [${minimum}, ${maximum}].` },
  ]
  return { input, result: [minimum, maximum], frames }
}
