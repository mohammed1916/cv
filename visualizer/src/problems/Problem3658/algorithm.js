const MAX_N = 40

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Number.isInteger(data.n)) throw new Error('Use an object like {"n":4}.')
  if (data.n < 1 || data.n > MAX_N) throw new Error(`n must be between 1 and ${MAX_N}.`)
  return { n: data.n }
}

export const code = `gcd of the sum of the first n odd numbers and the sum of the first n even numbers
  set odd_sum to 0 and even_sum to 0
  for i from 1 to n
    add the i-th odd number, 2 * i - 1, to odd_sum
    add the i-th even number, 2 * i, to even_sum
  while the second number is not 0
    replace (first, second) with (second, first mod second)
  return the first number`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = text => {
  const at = code.findIndex(c => c.text.includes(text))
  if (at < 0) throw new Error(`Missing pseudocode line: ${text}`)
  return at + 1
}

export const python = `def gcd_of_odd_and_even_sums(n):
    odd_sum = even_sum = 0
    for i in range(1, n + 1):
        odd_sum += 2 * i - 1
        even_sum += 2 * i
    first, second = odd_sum, even_sum
    while second != 0:
        first, second = second, first % second
    return first
`
const pyLines = python.split('\n')
const P = text => {
  const at = pyLines.findIndex(line => line.includes(text))
  if (at < 0) throw new Error(`Missing python line: ${text}`)
  return at + 1
}

export function buildTrace({ n }) {
  let oddSum = 0
  let evenSum = 0
  const base = () => ({ i: 0, oddSum, evenSum, calls: [] })
  const frames = [{ ...base(), pythonLine: P('odd_sum = even_sum = 0'), phase: 'start', activeLine: L('set odd_sum'),
    message: 'Both sums start at 0. The square on the left will hold the odd sum, the rectangle the even sum.' }]
  for (let i = 1; i <= n; i++) {
    oddSum += 2 * i - 1
    frames.push({ ...base(), i, pythonLine: P('odd_sum += 2'), phase: 'sum', activeLine: L('add the i-th odd'),
      message: `Add ${2 * i - 1}: an L-shaped layer of ${2 * i - 1} cells grows the square to ${i} x ${i} = ${oddSum}.` })
    evenSum += 2 * i
    frames.push({ ...base(), i, pythonLine: P('even_sum += 2'), phase: 'sum', activeLine: L('add the i-th even'),
      message: `Add ${2 * i}: the rectangle grows to ${i} x ${i + 1} = ${evenSum}, one column wider than the square.` })
  }
  let first = oddSum
  let second = evenSum
  const calls = [{ first, second }]
  frames.push({ ...base(), i: n, calls: calls.slice(), pythonLine: P('first, second = odd_sum'), phase: 'euclid', activeLine: L('while the second'),
    message: `Start Euclid with gcd(${first}, ${second}). The sums differ by exactly n = ${evenSum - oddSum}.` })
  while (second !== 0) {
    const remainder = first % second
    const note = `${first} mod ${second} = ${remainder}`
    ;[first, second] = [second, remainder]
    calls.push({ first, second, note })
    frames.push({ ...base(), i: n, calls: calls.slice(), pythonLine: P('first, second = second'), phase: 'euclid', activeLine: L('replace (first'),
      message: `${note}, so gcd continues as gcd(${first}, ${second}).` })
  }
  frames.push({ ...base(), i: n, calls: calls.slice(), pythonLine: P('return first'), phase: 'done', activeLine: L('return the first'),
    message: `The second number is 0, so the answer is ${first}, which equals n.` })
  return { input: { n }, result: first, frames }
}

const CLOSED_FORM_EUCLID = `def gcd_of_odd_and_even_sums(n):
    odd_sum = n * n            # 1 + 3 + ... + (2n - 1) fills an n x n square
    even_sum = n * (n + 1)     # 2 + 4 + ... + 2n fills an n x (n + 1) rectangle
    def gcd(first, second):
        if second == 0:
            return first
        return gcd(second, first % second)
    return gcd(odd_sum, even_sum)
`

const DIRECT = `def gcd_of_odd_and_even_sums(n):
    # gcd(n * n, n * (n + 1)) = n * gcd(n, n + 1) = n * 1
    return n
`

export const alternatives = [
  {
    name: 'Closed-form sums, then Euclid',
    intuition: 'Skip the loop: the first n odd numbers fill an n x n square, so their sum is n squared, and the first n even numbers are twice 1 + 2 + ... + n, which is n(n + 1). Euclid then always takes the same short path: gcd(n^2, n^2 + n) -> gcd(n^2 + n, n^2) -> gcd(n^2, n) -> gcd(n, 0) = n.',
    time: 'O(1)',
    space: 'O(1)',
    code: CLOSED_FORM_EUCLID,
    python: CLOSED_FORM_EUCLID,
  },
  {
    name: 'Return n directly',
    intuition: 'Both sums share the factor n: n^2 = n * n and n(n + 1). What is left, n and n + 1, are consecutive integers, and any common divisor of them divides their difference 1, so they are coprime. The gcd is n * 1 = n, with no arithmetic at all.',
    time: 'O(1)',
    space: 'O(1)',
    code: DIRECT,
    python: DIRECT,
  },
]
