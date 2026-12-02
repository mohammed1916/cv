// Own wording and sample data. Parity counts follow the Python solution in `python`.
export const phases = [
  { id: 'count', label: 'Classify chips', description: 'Sort each chip by the parity of its position. Two-step moves keep the parity, so a chip can reach any spot of its parity for free.' },
  { id: 'choose', label: 'Choose target', description: 'Gather everything onto the larger parity group. Each chip in the smaller group pays 1 to change parity.' },
  { id: 'done', label: 'Result', description: 'Return the cost of the smaller group.' },
]

export const inputLabel = 'Array of chip positions (JSON)'
export const complexity = 'O(n) time and O(1) extra space. The visualizer caps the input at 20 chips with positions from 0 to 30.'
export const examples = [
  { label: 'Mixed parity', input: '[2,5,4,8]' },
  { label: 'Even chips are the minority', input: '[6,6,7,9,9]' },
  { label: 'Already together', input: '[4,4,4]' },
  { label: 'Single chip', input: '[5]' },
  { label: 'Equal positions', input: '[3,3,3]' },
  { label: 'Extreme positions', input: '[0,30]' },
  { label: 'Long run: twenty chips', input: '[21,20,3,22,14,18,28,18,19,15,30,4,14,7,27,23,2,25,23,26]' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!Array.isArray(data) || data.length < 1 || data.length > 20) throw new Error('Enter a JSON array of 1 to 20 chip positions.')
  data.forEach((p, i) => {
    if (!Number.isInteger(p) || p < 0 || p > 30) throw new Error(`Position ${i} must be an integer from 0 to 30.`)
  })
  return data
}

const codeLines = [
  "function minCostToMoveChips(position) {",
  "  let even = 0",
  "  let odd = 0",
  "  for (const p of position) {",
  "    if (p % 2 === 0) even += 1",
  "    else odd += 1",
  "  }",
  "  return Math.min(even, odd)",
  "}",
]
const codeText = codeLines.join('\n')
const pythonText = `def min_cost(position):
    even = odd = 0
    for p in position:
        if p % 2 == 0:
            even += 1
        else:
            odd += 1
    return min(even, odd)     # move the smaller group across, one coin each`

export const code = codeText.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = pythonText
const L = key => codeText.split('\n').findIndex(line => line.includes(key)) + 1
const P = key => pythonText.split('\n').findIndex(line => line.includes(key)) + 1

export function buildTrace(positions) {
  const frames = []
  let even = 0
  let odd = 0
  frames.push({
    phase: 'count', activeLine: L('let even = 0'), pythonLine: P('even = odd = 0'),
    message: `There are ${positions.length} chips. Start both parity counts at zero.`,
    why: 'Only parity matters for the cost, so two counters, one per parity, are enough. Both start empty and fill as each chip is read.',
    compare: null, snapshot: { even, odd, index: -1 },
  })
  positions.forEach((p, index) => {
    const isEven = p % 2 === 0
    if (isEven) even += 1
    else odd += 1
    frames.push({
      phase: 'count', activeLine: L('if (p % 2 === 0)'), pythonLine: P('if p % 2 == 0'),
      message: `Chip at ${p} is ${p % 2 === 0 ? 'even' : 'odd'}, so the ${p % 2 === 0 ? 'even' : 'odd'} count becomes ${p % 2 === 0 ? even : odd}.`,
      why: 'A move by two keeps a chip on its parity, so the position alone decides which group the chip joins.',
      compare: { left: { label: 'Position mod 2', value: p % 2 }, right: { label: 'Even remainder', value: 0 }, op: isEven ? '==' : '!=', verdict: isEven ? 'Remainder 0, so the chip joins the even count.' : 'Remainder 1, so the chip joins the odd count.' },
      snapshot: { even, odd, index, position: p },
    })
  })
  const cost = Math.min(even, odd)
  const target = even >= odd ? 'even' : 'odd'
  frames.push({
    phase: 'choose', activeLine: L('return Math.min'), pythonLine: P('return min(even, odd)'),
    message: `${target === 'even' ? 'Even' : 'Odd'} positions hold the larger group, so gather there. The ${cost} chip${cost === 1 ? '' : 's'} on the other parity pay 1 each.`,
    why: 'Each chip on the other parity must pay 1 to change parity. Gathering on the larger group leaves the smaller group to pay, which is the cheaper total.',
    compare: { left: { label: 'Even chips', value: even }, right: { label: 'Odd chips', value: odd }, op: even >= odd ? '>=' : '<', verdict: even >= odd ? 'Even is at least as large, so gather on even.' : 'Odd is larger, so gather on odd.' },
    snapshot: { even, odd, index: positions.length - 1, target, cost },
  })
  frames.push({
    phase: 'done', activeLine: L('return Math.min'), pythonLine: P('return min'),
    message: `Minimum cost: ${cost}.`,
    why: 'The larger group costs nothing to gather, and each chip of the smaller group pays 1. The minimum is therefore the size of the smaller group.',
    compare: null, snapshot: { even, odd, index: positions.length - 1, target, cost },
  })
  return { input: positions, result: cost, frames }
}
