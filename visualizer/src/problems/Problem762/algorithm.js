export const code = `function countPrimeSetBits(left, right) {
  const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19])
  let count = 0
  for (let x = left; x <= right; x++) {
    const bits = x.toString(2).split('1').length - 1 // bits = number of 1 bits in binary x
    if (primes.has(bits)) count = count + 1
  }
  return count
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19]

export const python = `def count_prime_set_bits(left, right):
    primes = {2, 3, 5, 7, 11, 13, 17, 19}
    count = 0
    for x in range(left, right + 1):
        bits = bin(x).count('1')
        if bits in primes:
            count += 1
    return count`

export function parseInput(text) {
  const v = JSON.parse(text)
  if (!Array.isArray(v) || v.length !== 2 || v.some(n => !Number.isInteger(n))) throw new Error('Enter [left, right] as two integers.')
  const [left, right] = v
  if (left < 1 || right > 1000000 || left > right) throw new Error('Need 1 <= left <= right <= 1,000,000.')
  if (right - left > 200) throw new Error('Visualization cap: right - left must be at most 200.')
  return { left, right }
}

export function buildTrace({ left, right }) {
  const numbers = []
  const bitsOf = []
  const frames = [{ phase: 'start', activeLine: L('primes = new Set'), pythonLine: 2, count: 0, index: -1, bits: null, isPrime: null, compare: null, why: 'We do this step and repeat it until every number from left to right has been counted and tested. First fix the small prime set, because a number below 2^20 has at most 20 set bits.', message: 'Numbers below 2^20 have at most 20 set bits, so the primes to recognise are 2, 3, 5, 7, 11, 13, 17, 19.' }]
  let count = 0
  for (let x = left; x <= right; x++) {
    const bits = x.toString(2).split('1').length - 1
    numbers.push(x); bitsOf.push(bits)
    const index = numbers.length - 1
    frames.push({ phase: 'count', activeLine: L('bits = x.toString(2)'), pythonLine: 5, count, index, bits, isPrime: null, binary: x.toString(2), compare: null, why: `Look at ${x}. Writing it in binary gives ${x.toString(2)}, and counting its 1 digits gives ${bits}. That count is what the prime test will check.`, message: `${x} is ${x.toString(2)} in binary, which has ${bits} set bit${bits === 1 ? '' : 's'}.` })
    const isPrime = PRIMES.includes(bits)
    if (isPrime) count++
    frames.push({ phase: 'test', activeLine: isPrime ? L('count = count + 1') : L('if (primes.has(bits))'), pythonLine: isPrime ? 7 : 6, count, index, bits, isPrime, binary: x.toString(2),
      compare: null, why: isPrime ? `The bit count ${bits} is in the prime set, so ${x} is counted. The count rises to ${count}.` : `The bit count ${bits} is not in the prime set, so ${x} is skipped and the count stays at ${count}.`,
      message: isPrime ? `${bits} is prime, so ${x} counts. Total: ${count}.` : `${bits} is not prime (1 and 0 are not prime), so ${x} is skipped.` })
  }
  frames.push({ phase: 'done', activeLine: L('return count'), pythonLine: 8, count, index: numbers.length - 1, bits: null, isPrime: null, compare: null, why: `The loop stops here because x has passed ${right}. Every number in the range has been counted and tested, and the total is ${count}.`, message: `${count} number${count === 1 ? '' : 's'} in [${left}, ${right}] have a prime number of set bits.` })
  return { input: { left, right }, numbers, bitsOf, result: count, frames }
}
