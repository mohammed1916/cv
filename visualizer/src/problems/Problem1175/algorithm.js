export const phases = [
  { id: 'scan', label: 'Count primes', description: 'Test each number from 2 to n and count the primes.' },
  { id: 'primes', label: 'Prime slots', description: 'Multiply 1 through p to place the primes in the prime-numbered positions.' },
  { id: 'others', label: 'Other slots', description: 'Multiply 1 through n - p to place the remaining values in the other positions.' },
  { id: 'combine', label: 'Combine', description: 'Multiply the two group counts together, modulo 1,000,000,007.' },
  { id: 'done', label: 'Complete', description: 'Return the arrangement count.' },
]

const MOD = 1000000007
const CODE = [
  'function countArrangements(n) {',
  '  let primeCount = 0',
  '  for (let x = 2; x <= n; x++) if (isPrime(x)) primeCount++',
  '  const primeSlots = factorial(primeCount) % MOD',
  '  const otherSlots = factorial(n - primeCount) % MOD',
  '  return Number((BigInt(primeSlots) * BigInt(otherSlots)) % 1000000007n)',
  '}',
]
const PY = [
  'def num_prime_arrangements(n):',
  '    prime_count = 0',
  '    for x in range(2, n + 1):',
  '        if is_prime(x):',
  '            prime_count += 1',
  '    prime_slots = factorial(prime_count) % MOD',
  '    other_slots = factorial(n - prime_count) % MOD',
  '    return prime_slots * other_slots % MOD',
]

export const code = CODE.map((text, index) => ({ line: index + 1, text }))
export const python = PY.join('\n')

const L = { init: 2, test: 3, primes: 4, others: 5, ret: 6 }
const P = { init: 2, test: 4, primes: 6, others: 7, ret: 8 }

export function parseInput(text) {
  const n = Number(String(text).trim())
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('Enter one whole number from 1 to 100.')
  return n
}

function smallestDivisor(x) {
  for (let d = 2; d * d <= x; d++) if (x % d === 0) return d
  return 0
}

export function buildTrace(n) {
  const frames = []
  const marks = []
  const state = { n, x: null, prime: null, primeCount: 0, factor: null, primeSlots: null, otherSlots: null, answer: null }
  const push = (phase, key, message, extra = {}) => frames.push({
    phase, activeLine: L[key], pythonLine: P[key], message,
    snapshot: { ...state, marks: [...marks] }, ...extra,
  })

  push('scan', 'init', `Start counting for n = ${n}. Nothing has been tested yet.`, { why: `Prime values must sit in prime positions, so the positions split into prime and non-prime groups. First we count the primes up to ${n}.` })
  for (let x = 2; x <= n; x++) {
    const divisor = smallestDivisor(x)
    const prime = divisor === 0
    if (prime) state.primeCount += 1
    Object.assign(state, { x, prime })
    marks.push({ x, prime })
    push('scan', 'test', prime
      ? `${x} has no divisor up to its square root, so it is prime. Primes so far: ${state.primeCount}.`
      : `${x} is divisible by ${divisor}, so it is not prime. Primes so far: ${state.primeCount}.`, {
        why: prime
          ? `No divisor from 2 up to the square root of ${x} divides ${x}, so ${x} is prime.`
          : `${divisor} divides ${x}, so ${x} is not prime. The trial loop stops at the first divisor it finds.`,
        compare: prime
          ? { left: { label: '(floor sqrt x + 1) squared', value: (Math.floor(Math.sqrt(x)) + 1) ** 2 }, right: { label: 'x', value: x }, op: '>', verdict: 'Past the square root, so the trial loop ends with no divisor.' }
          : { left: { label: 'divisor squared', value: divisor * divisor }, right: { label: 'x', value: x }, op: '<=', verdict: 'The divisor is within the square-root test, and it divides x.' },
      })
  }

  const p = state.primeCount
  const others = n - p
  Object.assign(state, { x: null, prime: null, factor: null, primeSlots: 1 })
  let primeSlots = 1
  for (let i = 1; i <= p; i++) {
    primeSlots = (primeSlots * i) % MOD
    Object.assign(state, { factor: i, primeSlots })
    push('primes', 'primes', `Multiply by ${i} for the prime positions: ${primeSlots} so far.`, {
      why: `The prime group has ${p} values, so this multiplies in factor ${i} of ${p}! and keeps the product modulo MOD.`,
      compare: { left: { label: 'i', value: i }, right: { label: 'p', value: p }, op: '<=', verdict: 'Still inside the prime group, so the loop continues.' },
    })
  }

  let otherSlots = 1
  Object.assign(state, { factor: null, otherSlots: 1 })
  for (let i = 1; i <= others; i++) {
    otherSlots = (otherSlots * i) % MOD
    Object.assign(state, { factor: i, otherSlots })
    push('others', 'others', `Multiply by ${i} for the other positions: ${otherSlots} so far.`, {
      why: `The other group has ${others} values, so this multiplies in factor ${i} of ${others}! and keeps the product modulo MOD.`,
      compare: { left: { label: 'i', value: i }, right: { label: 'n - p', value: others }, op: '<=', verdict: 'Still inside the other group, so the loop continues.' },
    })
  }

  const answer = Number(BigInt(primeSlots) * BigInt(otherSlots) % BigInt(MOD))
  Object.assign(state, { factor: null, answer })
  push('combine', 'ret', `Multiply ${primeSlots} by ${otherSlots} and reduce modulo MOD: ${answer}.`, {
    why: `The loops stop here: the prime loop reached p = ${p} and the other loop reached n - p = ${others}. Both group counts are ready to combine.`,
  })
  push('done', 'ret', `The arrangement count for n = ${n} is ${answer}.`, {
    why: `The return stops the computation with the answer ${answer}.`,
  })
  return { input: n, result: answer, frames }
}
