// Reading used here: count the numbers from 1 to n whose digits are all different, then subtract from n.
// Shorter numbers are counted by place length. For numbers with the same length as n, walk the digits from the left:
// at each place, a smaller digit that is still free opens a branch whose remaining places can be filled in any
// distinct order. If n's own digit repeats an earlier one, the walk stops. If it never repeats, n itself is distinct.
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with n.')
  const { n } = input
  if (!Number.isInteger(n) || n < 1 || n > 1000000000) throw new Error('n is an integer from 1 to 1000000000.')
  return { n }
}

// Ordered choices of k distinct digits from m available digits.
export function perm(m, k) {
  if (k < 0 || k > m || m < 0) return 0
  let total = 1
  for (let i = 0; i < k; i += 1) total *= m - i
  return total
}

export function buildTrace({ n }) {
  const frames = []
  const digits = String(n).split('').map(Number)
  const L = digits.length
  let distinct = 0
  const snap = extra => ({ distinct, digits, used: [], ...extra })
  frames.push(snap({ pythonLine: PY('digits = [int'), phase: 'start', activeLine: L0('digits = the places'), index: -1, cur: null, count: null,
    message: `Look at ${n}, which has ${L} place${L === 1 ? '' : 's'}. First count the numbers with all different digits, then subtract them from ${n}.`,
    why: 'It is easier to count the numbers with no repeats and subtract, because the repeats are the leftover.' }))
  for (let len = 1; len < L; len += 1) {
    const add = 9 * perm(9, len - 1)
    distinct += add
    frames.push(snap({ pythonLine: PY('for length in range'), phase: 'length', activeLine: L0('shorter length'), index: -1, cur: null, count: add,
      message: `Numbers with ${len} place${len === 1 ? '' : 's'} have 9 choices for the first digit, then distinct choices for the rest: ${add} of them.`,
      why: 'Every shorter length is fully below n, so all of its distinct-digit numbers are counted.' }))
  }
  const used = new Set()
  let repeated = false
  for (let i = 0; i < L && !repeated; i += 1) {
    const d = digits[i]
    const remaining = L - i
    for (let c = i === 0 ? 1 : 0; c < d; c += 1) {
      if (used.has(c)) continue
      const ways = perm(9 - used.size, remaining - 1)
      distinct += ways
      frames.push(snap({ pythonLine: PY('distinct += perm'), phase: 'smaller', activeLine: L0('smaller free digit'), index: i, cur: c, count: ways, used: [...used].sort(),
        compare: { left: { label: 'Free digits here', value: 10 - used.size }, right: { label: 'Places still to fill', value: remaining - 1 }, op: '>=', verdict: 'Enough free digits remain, so the rest can all be different.' },
        why: `Placing ${c} here, below ${d}, makes the number smaller than ${n} from this point on.`,
        message: `Place ${i + 1} takes the smaller digit ${c}. The remaining places can be filled in ${ways} distinct ways.` }))
    }
    if (used.has(d)) {
      repeated = true
      frames.push(snap({ pythonLine: PY('if d in used'), phase: 'repeat', activeLine: L0('if d in used'), index: i, cur: d, count: null, used: [...used].sort(),
        compare: { left: { label: 'Earlier uses of this digit', value: 1 }, right: { label: 'Allowed repeats', value: 0 }, op: '>', verdict: 'So n and every number that shares this prefix repeat a digit.' },
        why: 'Once a digit repeats, every number that starts the same way is already counted as repeated.',
        message: `Place ${i + 1} uses ${d}, which already appeared. Nothing from here on can be all different, so the walk stops.` }))
    } else {
      used.add(d)
      frames.push(snap({ pythonLine: PY('used.add(d)'), phase: 'prefix', activeLine: L0('add d to used'), index: i, cur: d, count: null, used: [...used].sort(),
        why: 'The prefix so far has no repeats, so the walk can continue to the next place.',
        message: `Place ${i + 1} uses ${d}, which is new. Keep walking.` }))
    }
  }
  if (!repeated) {
    distinct += 1
    frames.push(snap({ pythonLine: PY('distinct += 1'), phase: 'self', activeLine: L0('n itself'), index: -1, cur: null, count: 1, used: [...used].sort(),
      message: `Every digit of ${n} is different, so ${n} itself is one more distinct number.` }))
  }
  const answer = n - distinct
  frames.push(snap({ pythonLine: PY('return n - distinct'), phase: 'done', activeLine: L0('return n - distinct'), index: -1, cur: null, count: null,
    compare: { left: { label: 'Numbers up to n', value: n }, right: { label: 'All different digits', value: distinct }, op: '>=', verdict: 'The difference is the count with a repeated digit.' },
    message: `${answer} of the numbers from 1 to ${n} have at least one repeated digit.` }))
  return { input: { n }, result: answer, frames }
}

export const code = `count numbers from 1 to n that repeat a digit
  digits = the places of n from left to right
  distinct = 0
  for each shorter length: add the distinct numbers of that length
  used = empty set
  for each place i with digit d
    for each smaller free digit c (not 0 at the first place)
      distinct += ways to fill the remaining places
    if d in used: stop the walk
    add d to used
  if the walk finished: distinct += 1 for n itself
  return n - distinct`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L0 = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def count_repeated(n):
    digits = [int(ch) for ch in str(n)]
    L = len(digits)
    distinct = 0
    for length in range(1, L):
        distinct += 9 * perm(9, length - 1)
    used = set()
    for i, d in enumerate(digits):
        remaining = L - i
        for c in range(1 if i == 0 else 0, d):
            if c not in used:
                distinct += perm(9 - len(used), remaining - 1)
        if d in used:
            return n - distinct
        used.add(d)
    distinct += 1
    return n - distinct
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}
