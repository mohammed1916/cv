export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Number.isInteger(input.n) || input.n < 1 || input.n > 1000000000) throw new Error('Use {"n": positive integer up to 1,000,000,000}.')
  return input
}

export function buildTrace(input) {
  const n = input.n
  const bits = n.toString(2)
  const L = bits.length
  const sequence = bits.split('')
  // fib[k] = binary strings of length k with no two adjacent ones.
  const fib = [1, 2]
  for (let k = 2; k <= L; k++) fib[k] = fib[k - 1] + fib[k - 2]
  const tableRows = (upTo) => fib.slice(0, L).map((v, k) => [k, v]).filter(([k]) => k <= upTo)
  const marks = {}
  const frames = []
  let count = 0
  const snap = (phase, message, activeLine, extra = {}) => frames.push({
    sequence, index: -1, marks: { ...marks }, metrics: { count }, table: tableRows(L - 1), tableHeaders: ['Free low bits k', 'Valid suffixes F(k)'], tableCaption: 'Valid-suffix counts (Fibonacci)', ...extra, message, phase, activeLine,
  })
  snap('start', `Write ${n} as ${bits}. Count numbers in [0, ${n}] with no two adjacent ones. At each 1 bit we can branch to 0 and let all lower bits be free; the table gives how many valid ways those free bits have.`, 1, { metrics: { n, binary: bits, count } })
  let prevOne = false
  let stopped = false
  for (let i = 0; i < L; i++) {
    const remaining = L - i - 1
    if (bits[i] === '1') {
      count += fib[remaining]
      marks[i] = `+${fib[remaining]}`
      snap('update', `Bit ${i} of n is 1. Put 0 there instead and leave ${remaining} low bit${remaining === 1 ? '' : 's'} free: all F(${remaining}) = ${fib[remaining]} valid suffixes are below n. Count is ${count}.`, 5,
        { index: i, window: [i + 1, L - 1], metrics: { count, freeBits: remaining, added: fib[remaining] } })
      if (prevOne) {
        marks[i] = `+${fib[remaining]} stop`
        snap('inspect', `The previous bit was also 1, so following n through this 1 would create two adjacent ones. No number sharing this prefix is valid: stop before counting n itself.`, 7, { index: i, metrics: { count, prefix: bits.slice(0, i + 1) } })
        stopped = true
        break
      }
    } else {
      marks[i] = 'follow'
      snap('inspect', `Bit ${i} of n is 0. Numbers matching n here must also put 0, so nothing branches off; keep following n.`, 5, { index: i, metrics: { count } })
    }
    prevOne = bits[i] === '1'
  }
  if (!stopped) {
    count += 1
    snap('update', `n = ${n} itself never has two adjacent ones, so it is valid too: +1.`, 9, { index: L - 1, metrics: { count, added: 1 } })
  }
  frames.push({ sequence, index: -1, marks: { ...marks }, metrics: { count }, table: tableRows(L - 1), tableHeaders: ['Free low bits k', 'Valid suffixes F(k)'], tableCaption: 'Valid-suffix counts (Fibonacci)', result: count, message: `${count} integers in [0, ${n}] have no adjacent ones in binary.`, phase: 'done', activeLine: 10 })
  return { input, result: count, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Count nonnegative integers at most n whose binary digits never contain adjacent ones."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "Precompute counts of valid suffixes by length. Scan the upper bound from its highest bit: whenever it has a one, replacing that bit with zero admits every valid suffix. Two consecutive ones end the remaining equal-prefix branch."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "Precompute counts of valid suffixes by length. Scan the upper bound from its highest bit: whenever it has a one, replacing that bit with zero admits every valid suffix. Two consecutive ones end the remaining equal-prefix branch."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Count nonnegative integers at most n whose binary digits never contain adjacent ones."
  }
]
export const code = [
  'bits = binary string of n',
  'fib[0] = 1, fib[1] = 2, fib[k] = fib[k-1] + fib[k-2]',
  'count = 0; prevOne = false',
  'for each bit i from the top:',
  '    if bit is 0: follow n, nothing to add',
  '    else: count += fib[remaining bits]  (branch to 0)',
  '        if prevOne: stop here',
  '    prevOne = bit is 1',
  'if no stop happened: count += 1  (n itself)',
  'return count',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def findIntegers(n):\n    bits = bin(n)[2:]\n    suffix = [1, 2]\n    for length in range(2, len(bits) + 1):\n        suffix.append(suffix[-1] + suffix[-2])\n    answer, previous = 0, 0\n    for index, character in enumerate(bits):\n        bit = int(character)\n        if bit:\n            answer += suffix[len(bits) - index - 1]  # step: branch\n            if previous:\n                return answer  # step: stop\n        previous = bit\n    return answer + 1  # step: return"
