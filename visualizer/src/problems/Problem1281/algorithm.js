export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with product 1 and digit sum 0. Read the number one decimal digit at a time, left to right.' },
  { id: 'digit', label: 'Read digit', description: 'Take the next decimal digit from the number.' },
  { id: 'multiply', label: 'Multiply', description: 'Multiply the running product by this digit.' },
  { id: 'add', label: 'Add', description: 'Add this digit to the running sum.' },
  { id: 'done', label: 'Subtract', description: 'Subtract the digit sum from the digit product.' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"n": 3945}.')
  const { n } = input
  if (!Number.isInteger(n) || n < 1 || n > 100000) throw new Error('n is an integer from 1 to 100000.')
  return { n }
}

export function buildTrace({ n }) {
  const digits = String(n).split('').map(Number)
  let product = 1
  let total = 0
  const snap = (index, digit) => ({ n, digits, index, digit, product, total })
  const frames = [{ phase: 'start', activeLine: L('let product = 1'), pythonLine: P('product, total'), snapshot: snap(null, null), message: `Start with product 1 and sum 0 for the digits of ${n}.`, why: 'Multiplying by nothing leaves a value unchanged, so the product starts at 1. The sum starts at 0 because no digit has been added yet.', compare: null }]
  digits.forEach((digit, index) => {
    frames.push({ phase: 'digit', activeLine: L('for (const ch of String(n))'), pythonLine: P('for ch in'), snapshot: snap(index, digit), message: `Read digit ${digit} at position ${index + 1}.`, why: `Digit ${digit} is needed for both the product and the sum, so it is taken from the number once and used for both.`, compare: null })
    product *= digit
    frames.push({ phase: 'multiply', activeLine: L('product *= digit'), pythonLine: P('product *='), snapshot: snap(index, digit), message: `Product becomes ${product}.`, why: `Multiplying by ${digit} extends the product of every digit read so far, so the product now covers this digit too.`, compare: null })
    total += digit
    frames.push({ phase: 'add', activeLine: L('total += digit'), pythonLine: P('total +='), snapshot: snap(index, digit), message: `Sum becomes ${total}.`, why: `Adding ${digit} extends the running sum of digits, which is subtracted from the product at the end.`, compare: null })
  })
  const result = product - total
  frames.push({ phase: 'done', activeLine: L('return product - total'), pythonLine: P('return product'), snapshot: snap(null, null), message: `${product} - ${total} = ${result}.`, why: 'Every digit has been folded into both accumulators, so the required difference is product minus sum.', compare: { left: { label: 'Product', value: product }, right: { label: 'Sum', value: total }, op: product >= total ? '>=' : '<', verdict: product >= total ? 'The product is not smaller, so the result is not negative.' : 'The sum is larger, so the result is negative.' } })
  return { input: { n }, result, frames }
}

export const code = `function subtractProductAndSum(n) {
  let product = 1
  let total = 0
  for (const ch of String(n)) {
    const digit = Number(ch)
    product *= digit
    total += digit
  }
  return product - total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def subtract_product_and_sum(n):
    product, total = 1, 0
    for ch in str(n):
        digit = int(ch)
        product *= digit
        total += digit
    return product - total
`
