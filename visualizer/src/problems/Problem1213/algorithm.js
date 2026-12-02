// Own wording and sample data. Three pointers follow the Python solution in `python`.
export const phases = [
  { id: 'start', label: 'Start', description: 'Place one pointer at the first value of each array.' },
  { id: 'compare', label: 'Compare heads', description: 'Read the three values under the pointers.' },
  { id: 'match', label: 'Common value', description: 'All three heads are equal, so the value is recorded and every pointer moves on.' },
  { id: 'advance', label: 'Advance smallest', description: 'Move only the pointers holding the smallest head. No later value in the other arrays can match it.' },
  { id: 'done', label: 'Result', description: 'Return the recorded common values.' },
]

export const inputLabel = 'Object with three strictly increasing arrays a, b and c (JSON)'
export const complexity = 'O(a + b + c) time and O(min length) extra space for the output. Each pointer only moves forward. The visualizer caps each array at 10 values.'
export const examples = [
  { label: 'Three shared values', input: '{"a":[2,5,8,12,20],"b":[1,5,8,9,20,30],"c":[5,8,20,40]}' },
  { label: 'Disjoint arrays', input: '{"a":[1,3,5],"b":[2,4,6],"c":[7,8]}' },
  { label: 'Only the last value', input: '{"a":[1,2,9],"b":[3,4,9],"c":[5,9]}' },
  { label: 'Single shared value', input: '{\"a\":[4],\"b\":[4],\"c\":[4]}' },
  { label: 'Equal arrays, every value shared', input: '{\"a\":[1,2,3],\"b\":[1,2,3],\"c\":[1,2,3]}' },
  { label: 'Long run: three sorted arrays', input: '{"a":[10,12,17,19,23,25,33,35,36,43],"b":[14,16,19,24,25,27,30,35,45,49],"c":[1,5,7,11,12,16,39,48,49,53]}' },
]

function strictlyIncreasingArray(value, name) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 10) throw new Error(`${name} must be an array of 1 to 10 integers.`)
  value.forEach((x, i) => {
    if (!Number.isInteger(x) || x < 0 || x > 99) throw new Error(`${name}[${i}] must be an integer from 0 to 99.`)
    if (i > 0 && x <= value[i - 1]) throw new Error(`${name} must be strictly increasing.`)
  })
  return value
}

export function parseInput(text) {
  const data = JSON.parse(text)
  return { a: strictlyIncreasingArray(data.a, 'a'), b: strictlyIncreasingArray(data.b, 'b'), c: strictlyIncreasingArray(data.c, 'c') }
}

const codeLines = [
  "function commonValues(a, b, c) {",
  "  let i = 0",
  "  let j = 0",
  "  let k = 0",
  "  const out = []",
  "  while (i < a.length && j < b.length && k < c.length) {",
  "    const x = a[i], y = b[j], z = c[k]",
  "    if (x === y && y === z) {",
  "      out.push(x)",
  "      i += 1; j += 1; k += 1",
  "    } else {",
  "      const m = Math.min(x, y, z)",
  "      if (x === m) i += 1",
  "      if (y === m) j += 1",
  "      if (z === m) k += 1",
  "    }",
  "  }",
  "  return out",
  "}",
]
const codeText = codeLines.join('\n')
const pythonText = `def common_values(a, b, c):
    i = j = k = 0                                   # one pointer per array
    out = []
    while i < len(a) and j < len(b) and k < len(c):
        x, y, z = a[i], b[j], c[k]
        if x == y == z:                             # common to all three
            out.append(x)
            i += 1; j += 1; k += 1
        else:
            m = min(x, y, z)
            if x == m: i += 1                       # advance only the smallest heads
            if y == m: j += 1
            if z == m: k += 1
    return out`

export const code = codeText.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = pythonText
const L = key => codeText.split('\n').findIndex(line => line.includes(key)) + 1
const P = key => pythonText.split('\n').findIndex(line => line.includes(key)) + 1

export function buildTrace({ a, b, c }) {
  const arrays = [['a', a], ['b', b], ['c', c]]
  const pos = [0, 0, 0]
  const out = []
  const frames = []
  const heads = () => arrays.map(([, arr], i) => (pos[i] < arr.length ? arr[pos[i]] : null))
  const snap = (extra = {}) => ({ pos: [...pos], heads: heads(), common: [...out], ...extra })
  frames.push({
    phase: 'start', activeLine: L('let i = 0'), pythonLine: P('i = j = k = 0'),
    message: 'Each pointer starts at the first value of its array. Nothing is common yet.',
    why: 'All three pointers begin at index 0 because the first value of each sorted array is its smallest candidate. A shared value cannot lie before any pointer.',
    compare: null, snapshot: snap(),
  })
  while (pos.every((p, i) => p < arrays[i][1].length)) {
    const current = heads()
    const low = Math.min(...current)
    const high = Math.max(...current)
    frames.push({
      phase: 'compare', activeLine: L('const x = a[i]'), pythonLine: P('x, y, z = a[i]'),
      message: `Heads are a=${current[0]}, b=${current[1]}, c=${current[2]}.`,
      why: 'A value is common only when all three heads are equal. Comparing the smallest head with the largest one tests exactly that.',
      compare: { left: { label: 'Smallest head', value: low }, right: { label: 'Largest head', value: high }, op: low === high ? '==' : '!=', verdict: low === high ? 'All three heads match, so the value is common.' : 'The heads differ, so the smallest one cannot be common yet.' },
      snapshot: snap(),
    })
    if (low === high) {
      out.push(current[0])
      pos[0] += 1; pos[1] += 1; pos[2] += 1
      frames.push({
        phase: 'match', activeLine: L('out.push(x)'), pythonLine: P('out.append(x)'),
        message: `All three heads are ${current[0]}, so it is common. Record it and move all three pointers on.`,
        why: 'Every array holds this value at its head, so it belongs to all three. Each array is strictly increasing, so any later common value must be larger than it.',
        compare: null, snapshot: snap({ found: current[0] }),
      })
    } else {
      const moved = []
      current.forEach((value, i) => { if (value === low) { pos[i] += 1; moved.push(arrays[i][0]) } })
      frames.push({
        phase: 'advance', activeLine: L('const m = Math.min'), pythonLine: P('m = min(x, y, z)'),
        message: `The smallest head is ${low}. The other arrays are already past it, so it cannot appear later there. Advance ${moved.join(' and ')}.`,
        why: 'Some head is larger than the smallest value, and that array is sorted, so it holds no copy of the smallest value ahead. The smallest value cannot be shared, so only the pointers sitting on it move.',
        compare: null, snapshot: snap({ low, moved }),
      })
    }
  }
  frames.push({
    phase: 'done', activeLine: L('return out'), pythonLine: P('return out'),
    message: out.length ? `Common values: [${out.join(', ')}].` : 'One array ran out before any value was shared, so the output is empty.',
    why: 'One array has no values left, so no later value can appear in all three arrays. The recorded values are the full answer.',
    compare: null, snapshot: snap({ end: true }),
  })
  return { input: { a, b, c }, result: out, frames }
}
