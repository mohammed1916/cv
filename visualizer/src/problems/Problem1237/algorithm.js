export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj !== 'object') throw new Error('Use an object with z and operation.')
  const { z, operation } = obj
  if (!Number.isInteger(z) || z < 1 || z > 100) throw new Error('z is an integer from 1 to 100.')
  if (operation !== 'sum' && operation !== 'product') throw new Error('operation is "sum" (x + y) or "product" (x * y); the hidden function is one of these here.')
  return { z, operation }
}

export function buildTrace(input) {
  const { z, operation } = input
  const apply = (x, y) => (operation === 'sum' ? x + y : x * y)
  const pairs = []
  const frames = []
  let x = 1
  let y = z
  frames.push({ phase: 'start', activeLine: L('let x = 1'), pythonLine: PY('x = 1'), x, y, value: null, pairs: [], message: `Start with x = 1 and y = ${z}.`,
    why: 'The function grows as either input grows, so starting with the smallest x and the largest y puts the search at a corner where each comparison rules out a whole row or column.', compare: null })
  while (x <= z && y >= 1) {
    const value = apply(x, y)
    if (value === z) {
      pairs.push([x, y])
      frames.push({ phase: 'found', activeLine: L('pairs.push'), pythonLine: PY('pairs.append'), x, y, value, pairs: pairs.map(p => [...p]), message: `f(${x}, ${y}) = ${value} equals z, so (${x}, ${y}) is a solution.`,
        why: 'The oracle returned exactly z, so this pair is a solution and is recorded before both pointers move inward.',
        compare: { left: { label: `f(${x}, ${y})`, value }, right: { label: 'z', value: z }, op: '=', verdict: 'It matches, so the pair is recorded.' } })
      x++
      y--
    } else if (value < z) {
      frames.push({ phase: 'low', activeLine: L('} else if (value < z)'), pythonLine: PY('x += 1', 1), x, y, value, pairs: pairs.map(p => [...p]), message: `f(${x}, ${y}) = ${value} is below z, so x moves up.`,
        why: 'The function is increasing in x, so a value below z means every smaller x with this y is also too small. x must move up.',
        compare: { left: { label: `f(${x}, ${y})`, value }, right: { label: 'z', value: z }, op: '<', verdict: 'It is below z, so x moves up.' } })
      x++
    } else {
      frames.push({ phase: 'high', activeLine: L('} else {'), pythonLine: PY('y -= 1', 1), x, y, value, pairs: pairs.map(p => [...p]), message: `f(${x}, ${y}) = ${value} is above z, so y moves down.`,
        why: 'The function is increasing in y, so a value above z means every larger y with this x is also too large. y must move down.',
        compare: { left: { label: `f(${x}, ${y})`, value }, right: { label: 'z', value: z }, op: '>', verdict: 'It is above z, so y moves down.' } })
      y--
    }
  }
  frames.push({ phase: 'done', activeLine: L('return pairs'), pythonLine: PY('return pairs'), x, y, value: null, pairs: pairs.map(p => [...p]), message: `Found ${pairs.length} solution pair(s).`,
    why: 'The pointers have crossed the search range, so every pair that satisfies the equation has been recorded.', compare: null })
  return { input, result: pairs, frames }
}

export const code = `function findSolutions(customfunction, z) {
  const pairs = []
  let x = 1
  let y = z
  while (x <= z && y >= 1) {
    const value = customfunction(x, y)
    if (value === z) {
      pairs.push([x, y])
      x += 1
      y -= 1
    } else if (value < z) {
      x += 1
    } else {
      y -= 1
    }
  }
  return pairs
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def find_solutions(z, operation):
    pairs = []
    x = 1
    y = z
    while x <= z and y >= 1:
        if operation == "sum":
            value = x + y
        else:
            value = x * y
        if value == z:
            pairs.append([x, y])
            x += 1
            y -= 1
        elif value < z:
            x += 1
        else:
            y -= 1
    return pairs
`

const PY = (s, nth = 0) => {
  let hits = -1
  const i = python.split('\n').findIndex(line => line.includes(s) && ++hits === nth)
  if (i < 0) throw new Error(`no Python line: ${s}`)
  return i + 1
}
