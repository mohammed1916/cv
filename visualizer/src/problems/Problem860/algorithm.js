export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object.')
  const { bills } = data
  if (!Array.isArray(bills) || bills.length < 1 || bills.length > 80) throw new Error('bills: use 1-80 bills.')
  if (!bills.every(b => [5, 10, 20].includes(b))) throw new Error('Bills must be 5, 10, or 20.')
  return { bills }
}

// The till is just two counters. A $20 prefers one $10 + one $5 so scarce fives are conserved.
export function buildTrace({ bills }) {
  let five = 0
  let ten = 0
  const tillTable = () => [['$5 bills', Math.max(0, five)], ['$10 bills', ten]]
  const marks = {}
  const make = (extra) => ({
    sequence: bills,
    index: -1,
    marks: { ...marks },
    tableHeaders: ['Till', 'Count'],
    tableCaption: 'Cash drawer (only $5 and $10 can ever be given back)',
    table: tillTable(),
    metrics: {},
    ...extra,
  })
  const frames = [{ ...make({}), phase: 'start', activeLine: 1, message: 'The drawer starts empty. Every customer pays with a 5, 10 or 20 for a 5-dollar lemonade and needs exact change.' }]
  let result = true
  for (let i = 0; i < bills.length; i++) {
    const bill = bills[i]
    let change = 'none'
    let line = 4
    if (bill === 5) { five++; line = 4 }
    else if (bill === 10) { five--; ten++; change = '$5'; line = 6 }
    else if (ten > 0) { ten--; five--; change = '$10 + $5'; line = 9 }
    else { five -= 3; change = '$5 + $5 + $5'; line = 12 }
    const ok = five >= 0
    if (!ok) line = 14
    marks[i] = ok ? 'served' : 'no change'
    frames.push({
      ...make({
        index: i,
        metrics: { bill, changeDue: bill - 5, changeGiven: ok ? change : 'impossible', fiveBills: Math.max(0, five), tenBills: ten, possible: ok },
      }),
      phase: 'update', activeLine: line,
      message: bill === 5
        ? `Customer ${i} pays 5: no change due, the $5 goes into the drawer.`
        : `Customer ${i} pays ${bill}: owes ${bill - 5} change. ${ok ? `Give ${change}.${bill === 20 && change.includes('$10') ? ' Using the ten keeps fives for later.' : ''}` : 'The drawer cannot make that change, so the sale fails.'}`,
    })
    if (!ok) { result = false; break }
  }
  frames.push({
    ...frames.at(-1), phase: 'done', activeLine: result ? 16 : 14, result,
    message: result ? 'Every customer received exact change.' : 'A customer could not be given exact change, so return false.',
  })
  return { input: { bills }, result, frames }
}

export const phases = [
  { id: 'start', label: 'Set up', description: 'Begin with an empty drawer; only counts of fives and tens matter.' },
  { id: 'inspect', label: 'Decide', description: 'Keep fives available: a ten plus a five is preferable to three fives when changing twenty.' },
  { id: 'update', label: 'Serve a customer', description: 'Take the bill, hand back change from the drawer, and update both counters.' },
  { id: 'done', label: 'Return', description: 'True if every customer was served, false at the first shortage.' },
]

export const code = `let five = 0, ten = 0
for (const bill of bills) {
  if (bill === 5) {
    five++
  } else if (bill === 10) {
    five--
    ten++
  } else if (ten > 0) {
    ten--
    five--
  } else {
    five -= 3
  }
  if (five < 0) return false
}
return true`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def solve(bills):
    five = ten = 0
    for bill in bills:
        if bill == 5:
            five += 1
        elif bill == 10:
            five -= 1
            ten += 1
        elif ten:
            ten -= 1
            five -= 1
        else:
            five -= 3
        if five < 0:
            return False
    return True`
