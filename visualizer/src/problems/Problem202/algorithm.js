// Repeat "replace n by the sum of the squares of its digits" and remember values seen.
// Reaching 1 means happy. Seeing a value twice means the process cycles, so it is not happy.
// Official constraint (local-reference raw statement): 1 <= n <= 2^31 - 1.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with n and an empty set of values already seen.' },
  { id: 'check', label: 'Check', description: 'Stop when n is 1 (happy) or when n was seen before (a cycle, so not happy).' },
  { id: 'remember', label: 'Remember', description: 'Add n to the seen set so a repeat can be detected.' },
  { id: 'square', label: 'Digit squares', description: 'Replace n by the sum of the squares of its digits.' },
  { id: 'done', label: 'Complete', description: 'Return whether the process ended at 1.' },
]

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^-?\d+$/.test(raw)) throw new Error('Enter n as a whole number, for example 19.')
  const n = Number(raw)
  if (n < 1 || n > 2 ** 31 - 1) throw new Error('n must satisfy 1 <= n <= 2^31 - 1.')
  return n
}

const digitSquares = n => String(n).split('').map(d => Number(d) ** 2)

export function buildTrace(start) {
  const frames = []
  const seen = []
  let n = start
  const base = () => ({ n, seen: [...seen] })
  frames.push({ ...base(), phase: 'init', activeLine: 2, digits: [], sum: null, cycle: false,
    message: `Check whether ${start} is happy. Nothing has been seen yet.` })

  while (true) {
    const repeat = seen.includes(n)
    const finished = n === 1 || repeat
    frames.push({ ...base(), phase: 'check', activeLine: 3, digits: [], sum: null, cycle: repeat && n !== 1,
      message: n === 1 ? `n = 1: the process ends at 1, so ${start} is happy.`
        : repeat ? `${n} was seen before: the process cycles, so ${start} is not happy.`
          : `n = ${n} is new and not 1: keep going.` })
    if (finished) break
    seen.push(n)
    frames.push({ ...base(), phase: 'remember', activeLine: 4, digits: [], sum: null, cycle: false,
      message: `Add ${n} to the seen set.` })
    const digits = digitSquares(n)
    const sum = digits.reduce((total, square) => total + square, 0)
    frames.push({ ...base(), phase: 'square', activeLine: 5, digits, sum, cycle: false,
      message: `Digit squares of ${n}: ${digits.join(' + ')} = ${sum}.` })
    n = sum
  }

  const result = n === 1
  frames.push({ ...base(), phase: 'done', activeLine: 6, digits: [], sum: null, cycle: !result,
    message: result ? `Return true: ${start} is happy.` : `Return false: ${start} is not happy.` })
  return { input: start, result, frames }
}

export const code = [
  'FUNCTION isHappy(n)',
  '  seen ← empty set',
  '  WHILE n ≠ 1 AND n NOT IN seen',
  '    ADD n TO seen',
  '    n ← sum of squares of the digits of n',
  '  RETURN n = 1',
]

export const python = `def is_happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
