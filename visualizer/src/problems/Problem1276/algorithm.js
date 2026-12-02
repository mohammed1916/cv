export const phases = [
  { id: 'start', label: 'Write equations', description: 'Let x be jumbo burgers and y be small burgers. Tomato slices give 4x + 2y and cheese slices give x + y.' },
  { id: 'solve', label: 'Eliminate y', description: 'Substitute y = cheese - x into the tomato equation. Halving the tomato count leaves x = tomato/2 - cheese.' },
  { id: 'check', label: 'Check counts', description: 'A solution must have whole, nonnegative counts. Both are checked before the answer is accepted.' },
  { id: 'done', label: 'Complete', description: 'Return [jumbo, small], or an empty list when no exact pair exists.' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"tomatoSlices": 14, "cheeseSlices": 5}.')
  const { tomatoSlices, cheeseSlices } = input
  if (!Number.isInteger(tomatoSlices) || tomatoSlices < 0 || tomatoSlices > 1000000) throw new Error('tomatoSlices is an integer from 0 to 1000000.')
  if (!Number.isInteger(cheeseSlices) || cheeseSlices < 0 || cheeseSlices > 1000000) throw new Error('cheeseSlices is an integer from 0 to 1000000.')
  return { tomatoSlices, cheeseSlices }
}

export function buildTrace({ tomatoSlices, cheeseSlices }) {
  const frames = []
  const snap = (halves, jumbo, small, ok) => ({ tomatoSlices, cheeseSlices, halves, jumbo, small, ok })
  frames.push({ phase: 'start', activeLine: L('if (tomatoSlices % 2 === 1)'), pythonLine: P('halves ='), snapshot: snap(null, null, null, null), message: `Jumbo burgers use 4 tomato and 1 cheese; small burgers use 2 tomato and 1 cheese. Tomato is ${tomatoSlices}, cheese is ${cheeseSlices}.`, why: 'Both ingredient totals must be used exactly, so the two burger types are described by two equations in the unknown counts.', compare: null })
  if (tomatoSlices % 2 !== 0) {
    frames.push({ phase: 'check', activeLine: L('return []'), pythonLine: P('return []'), snapshot: snap(null, null, null, false), message: `Every burger uses an even number of tomato slices, and ${tomatoSlices} is odd, so no exact pair exists.`, why: 'Each burger uses an even number of tomato slices, so any total of tomato slices that is odd cannot be used up exactly.', compare: { left: { label: 'Tomato slices mod 2', value: tomatoSlices % 2 }, right: { label: 'Even remainder', value: 0 }, op: '≠', verdict: 'The remainder is not zero, so no exact pair exists.' } })
    frames.push({ phase: 'done', activeLine: L('return []'), pythonLine: P('return []'), snapshot: snap(null, null, null, false), message: 'Return an empty list.', why: 'The tomato total cannot be split into whole burgers, so there is no answer to return.', compare: null })
    return { input: { tomatoSlices, cheeseSlices }, result: [], frames }
  }
  const halves = tomatoSlices / 2
  frames.push({ phase: 'solve', activeLine: L('const halves ='), pythonLine: P('halves ='), snapshot: snap(halves, null, null, null), message: `Halving the tomato equation gives 2x + y = ${halves}. Subtracting x + y = ${cheeseSlices} leaves x = ${halves} - ${cheeseSlices}.`, why: 'Subtracting the cheese equation removes y and leaves a single unknown, so the jumbo count follows directly.', compare: null })
  const jumbo = halves - cheeseSlices
  const small = cheeseSlices - jumbo
  frames.push({ phase: 'solve', activeLine: L('const jumbo = halves'), pythonLine: P('jumbo = halves'), snapshot: snap(halves, jumbo, small, null), message: `Jumbo = ${jumbo}, and small = ${cheeseSlices} - ${jumbo} = ${small}.`, why: 'Small burgers are whatever cheese is left after the jumbo burgers take their share.', compare: { left: { label: 'Halved tomato count', value: halves }, right: { label: 'Cheese slices', value: cheeseSlices }, op: halves >= cheeseSlices ? '>=' : '<', verdict: 'Jumbo = halves minus cheese, so it is nonnegative only when halves is at least cheese.' } })
  const ok = jumbo >= 0 && small >= 0
  frames.push({ phase: 'check', activeLine: L('if (jumbo < 0'), pythonLine: P('if jumbo < 0'), snapshot: snap(halves, jumbo, small, ok), message: ok ? 'Both counts are nonnegative, so this is an exact pair.' : `${jumbo < 0 ? 'Jumbo' : 'Small'} is negative, so no burger mix uses everything.`, why: 'A negative count would mean a burger type is made a negative number of times, so both counts must be checked.', compare: { left: { label: 'Smaller count', value: Math.min(jumbo, small) }, right: { label: 'Zero', value: 0 }, op: ok ? '>=' : '<', verdict: ok ? 'Both counts are nonnegative, so the pair is valid.' : 'One count is negative, so the pair is rejected.' } })
  const result = ok ? [jumbo, small] : []
  frames.push({ phase: 'done', activeLine: L('return [jumbo, small]'), pythonLine: P('return'), snapshot: snap(halves, jumbo, small, ok), message: ok ? `Return [${jumbo}, ${small}].` : 'Return an empty list.', why: ok ? 'Both counts are whole and nonnegative and use every slice, so this pair is the answer.' : 'The validation failed, so no burger mix uses all the slices and the answer is empty.', compare: null })
  return { input: { tomatoSlices, cheeseSlices }, result, frames }
}

export const code = `function numOfBurgers(tomatoSlices, cheeseSlices) {
  if (tomatoSlices % 2 === 1) return []
  const halves = tomatoSlices / 2
  const jumbo = halves - cheeseSlices
  const small = cheeseSlices - jumbo
  if (jumbo < 0 || small < 0) return []
  return [jumbo, small]
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def num_of_burgers(tomato_slices, cheese_slices):
    if tomato_slices % 2:
        return []
    halves = tomato_slices // 2
    jumbo = halves - cheese_slices
    small = cheese_slices - jumbo
    if jumbo < 0 or small < 0:
        return []
    return [jumbo, small]
`
