// Multiply (a+bi)(c+di) = (ac - bd) + (ad + bc)i, with each input written as "real+imaginaryi".
// Official constraint (verified against local-reference raw statement): real and imaginary parts are integers in [-100, 100].

export const phases = [
  { id: 'init', label: 'Start', description: 'Name the two complex numbers that will be multiplied.' },
  { id: 'parse', label: 'Parse', description: 'Split each string into its real and imaginary integers.' },
  { id: 'calc_real', label: 'Real part', description: 'The real part of the product is ac minus bd, because i·i = -1.' },
  { id: 'calc_imag', label: 'Imaginary part', description: 'The imaginary part of the product is ad plus bc.' },
  { id: 'done', label: 'Complete', description: 'Format the real and imaginary parts as one string.' },
]

const COMPLEX = /^(-?\d+)\+(-?\d+)i$/

function readComplex(text) {
  const match = COMPLEX.exec(text)
  if (!match) throw new Error(`"${text}" is not in the form real+imaginaryi, such as 3+-4i.`)
  const real = Number(match[1]) || 0
  const imag = Number(match[2]) || 0
  if (Math.abs(real) > 100 || Math.abs(imag) > 100) {
    throw new Error('Official range: the real and imaginary parts are integers from -100 to 100.')
  }
  return { real, imag }
}

// Input text is "num1, num2", for example "1+1i, 1+-1i".
export function parseInput(text) {
  const parts = String(text ?? '').split(',').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Enter two complex numbers separated by a comma, such as 7+-4i, -3+8i.')
  const first = readComplex(parts[0])
  const second = readComplex(parts[1])
  return { num1: parts[0], num2: parts[1], a: first.real, b: first.imag, c: second.real, d: second.imag }
}

export function buildTrace(parsed) {
  const { num1, num2, a, b, c, d } = parsed
  const frames = []
  // Snapshots copy this object, so a frame only shows values computed up to its own step.
  const known = { a: null, b: null, c: null, d: null, ac: null, bd: null, ad: null, bc: null, real: null, imag: null, result: null }
  const snap = (phase, activeLine, message, why = '', compare = null) => frames.push({ phase, activeLine, message, why, compare, ...known })

  snap('init', 1, `Multiply ${num1} by ${num2} using (a+bi)(c+di).`, 'We split both numbers into parts and compute the real and imaginary parts once each, then stop. There is no loop, so the steps below fill in one fixed formula.')

  known.a = a
  known.b = b
  snap('parse', 2, `num1 = ${a}+${b}i, so a = ${a} and b = ${b}.`, `Split ${num1} at the plus sign: the first number is the real part a = ${a}, and the number before "i" is the imaginary part b = ${b}.`)

  known.c = c
  known.d = d
  snap('parse', 3, `num2 = ${c}+${d}i, so c = ${c} and d = ${d}.`, `The same split on ${num2} gives c = ${c} and d = ${d}. Now all four numbers are known.`)

  known.ac = a * c
  known.bd = b * d
  known.real = known.ac - known.bd
  snap('calc_real', 4, `Real part: ${a}·${c} − ${b}·${d} = ${known.ac} − ${known.bd} = ${known.real}.`,
    `Because i·i = -1, the b·d term flips sign, so the real part is a·c minus b·d.`,
    { left: { label: 'a·c', value: known.ac }, right: { label: 'b·d', value: known.bd }, op: known.ac >= known.bd ? '>=' : '<', verdict: `Subtracting b·d gives the real part ${known.real}.` })

  known.ad = a * d
  known.bc = b * c
  known.imag = known.ad + known.bc
  snap('calc_imag', 5, `Imaginary part: ${a}·${d} + ${b}·${c} = ${known.ad} + ${known.bc} = ${known.imag}.`,
    `Expanding (a+bi)(c+di) gives a·d and b·c as the two i terms, and they add together.`,
    { left: { label: 'a·d', value: known.ad }, right: { label: 'b·c', value: known.bc }, op: known.ad >= known.bc ? '>=' : '<', verdict: `Adding both gives the imaginary part ${known.imag}.` })

  known.result = `${known.real}+${known.imag}i`
  snap('done', 6, `Result: ${known.result}.`, `Nothing is left to compute: the real and imaginary parts are both ready, so the function stops and returns ${known.result}.`)
  return { input: `${num1}, ${num2}`, result: known.result, frames }
}

export const code = [
  'FUNCTION complexNumberMultiply(num1, num2)',
  '  (a, b) ← integers before and after "+" in num1, without the trailing "i"',
  '  (c, d) ← integers before and after "+" in num2, without the trailing "i"',
  '  real ← a·c − b·d',
  '  imag ← a·d + b·c',
  '  RETURN real + "+" + imag + "i"',
]

export const python = `def complexNumberMultiply(num1, num2):
    a, b = map(int, num1[:-1].split('+'))
    c, d = map(int, num2[:-1].split('+'))
    real = a * c - b * d
    imag = a * d + b * c
    return f"{real}+{imag}i"`

// Pseudocode line -> Python line (the two parse lines and the two part lines match one for one).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
