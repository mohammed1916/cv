// Reading used here: write the target in base x. Each place holds a digit cur. A place can be reached either by adding
// cur copies (cost 2 each, the copy plus its operator) or by subtracting x - cur copies from the next power (cost 2 each).
// Costs for a place with k places below it are carried forward as two running totals: pos (overshoot-free) and neg (borrowed).
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with x and target.')
  const { x, target } = input
  if (!Number.isInteger(x) || x < 2 || x > 100) throw new Error('x is an integer from 2 to 100.')
  if (!Number.isInteger(target) || target < 1 || target > 1000000000) throw new Error('target is an integer from 1 to 1000000000.')
  return { x, target }
}

export function baseDigits(x, target) {
  const digits = []
  let t = target
  while (t > 0) { digits.push(t % x); t = Math.floor(t / x) }
  return digits
}

export function buildTrace({ x, target }) {
  const frames = []
  const digits = baseDigits(x, target)
  let pos = 0
  let neg = 0
  let k = 0
  const snap = extra => ({ pos, neg, k, digits, ...extra })
  frames.push(snap({ pythonLine: PY('pos = neg = k = 0'), phase: 'start', activeLine: L('pos = neg = k = 0'), index: -1, cur: null,
    message: `Write ${target} in base ${x}. Its places, from the lowest upward, hold ${digits.join(', ')}.`,
    why: 'Every number can be built from powers of the base, so the digits tell us how many copies each place needs.' }))
  digits.forEach((cur, i) => {
    frames.push(snap({ pythonLine: PY('target, cur = divmod'), phase: 'digit', activeLine: L('target, cur = divmod(target, x)'), index: i, cur,
      message: `Place ${i + 1} holds ${cur}. ${i === 0 ? 'This is the lowest place, so the two totals start fresh.' : 'Higher places now combine with the totals from below.'}`,
      why: `The place's digit says how many copies of ${x} are needed there, or how many are missing from the next power.` }))
    if (k === 0) {
      pos = cur * 2
      neg = (x - cur) * 2
      frames.push(snap({ pythonLine: PY('pos, neg = cur * 2'), phase: 'first', activeLine: L('if this is the lowest place'), index: i, cur,
        message: `Lowest place: ${cur} copies cost ${pos}, and reaching the next power by missing ${x - cur} copies costs ${neg}.`,
        why: 'The lowest place has no higher power to borrow against, so a unit here is built from copies of the base alone.' }))
    } else {
      const oldPos = pos
      const oldNeg = neg
      const a = cur * k + oldPos
      const b = (cur + 1) * k + oldNeg
      pos = Math.min(a, b)
      frames.push(snap({ pythonLine: PY('pos, neg = min'), phase: 'compare', activeLine: L('update pos and neg'), index: i, cur,
        compare: { left: { label: 'Add here', value: a }, right: { label: 'Borrow from above', value: b }, op: a <= b ? '<=' : '>', verdict: a <= b ? 'Adding here is cheaper for the upward total.' : 'Borrowing from above is cheaper for the upward total.' },
        why: 'Two ways reach the same place, and the cheaper one is kept.',
        message: `New upward total: the cheaper of the two ways, which gives ${pos}.` }))
      const c = (x - cur) * k + oldPos
      const d = (x - cur - 1) * k + oldNeg
      neg = Math.min(c, d)
      frames.push(snap({ pythonLine: PY('pos, neg = min'), phase: 'compare', activeLine: L('update pos and neg'), index: i, cur,
        compare: { left: { label: 'Missing copies here', value: c }, right: { label: 'Missing with a borrow', value: d }, op: c <= d ? '<=' : '>', verdict: c <= d ? 'Missing copies here is cheaper for the borrowed total.' : 'Borrowing is cheaper for the borrowed total.' },
        why: 'The borrowed total covers the case where the next power is taken and one more copy is subtracted.',
        message: `New borrowed total: the cheaper of the two ways, which gives ${neg}.` }))
    }
    k += 1
  })
  const alt = k + neg
  const answer = Math.min(pos, alt) - 1
  frames.push(snap({ pythonLine: PY('return min(pos, k + neg) - 1'), phase: 'done', activeLine: L('return min'), index: -1, cur: null,
    compare: { left: { label: 'Upward total', value: pos }, right: { label: 'Borrowed total plus places', value: alt }, op: pos <= alt ? '<=' : '>', verdict: 'The smaller one, minus one for the first operator, is the answer.' },
    message: `The fewest operators is ${answer}.` }))
  return { input: { x, target }, result: answer, frames }
}

export const code = `least operators to express target using only x
  pos = neg = k = 0
  while target remains
    target, cur = divmod(target, x)
    if this is the lowest place: pos = cur * 2, neg = (x - cur) * 2
    else: update pos and neg with the cheaper of two choices
    k += 1
  return min(pos, k + neg) - 1`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def least_ops(x, target):
    pos = neg = k = 0
    while target:
        target, cur = divmod(target, x)
        if k:
            pos, neg = min(cur * k + pos, (cur + 1) * k + neg), min((x - cur) * k + pos, (x - cur - 1) * k + neg)
        else:
            pos, neg = cur * 2, (x - cur) * 2
        k += 1
    return min(pos, k + neg) - 1
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}
