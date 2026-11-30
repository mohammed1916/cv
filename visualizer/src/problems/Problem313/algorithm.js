// Multi-pointer merge: each prime keeps a pointer into the sequence so that prime * ugly[pointer] is its next candidate.
// The next term is the smallest candidate, and every prime whose candidate equals it advances its pointer.

export const phases = [
  { id: 'init', label: 'Start', description: 'The sequence begins with 1. Each prime starts with its candidate prime × 1.' },
  { id: 'candidate', label: 'Pick smallest', description: 'The next term is the smallest current candidate. Append it to the sequence.' },
  { id: 'advance', label: 'Advance pointer', description: 'Every prime whose candidate equals the new term moves its pointer forward, so the same product is not emitted twice.' },
  { id: 'done', label: 'Answer', description: 'The n-th term is the answer.' },
]

// Official constraints (verified against local-reference/leetcode/raw): 1 <= n <= 10^5, 1 <= primes.length <= 100,
// 2 <= primes[i] <= 1000, each prime, unique and sorted ascending.
// Visual limit (labelled): the sequence view shows up to 24 terms.
function isPrime(value) {
  if (value < 2) return false
  for (let d = 2; d * d <= value; d++) if (value % d === 0) return false
  return true
}

export function parseInput(text) {
  let data
  try {
    data = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Use { "n": 12, "primes": [2, 7, 13, 19] }; n must be 1–24 and primes must be integers greater than 1.')
  }
  if (!data || !Number.isInteger(data.n) || data.n < 1 || data.n > 100000) throw new Error('n must be an integer from 1 to 100000.')
  if (!Array.isArray(data.primes) || data.primes.length < 1 || data.primes.length > 100) throw new Error('primes must hold between 1 and 100 values.')
  data.primes.forEach((prime, index) => {
    if (!Number.isInteger(prime) || prime < 2 || prime > 1000 || !isPrime(prime)) throw new Error(`primes[${index}] must be a prime from 2 to 1000.`)
    if (index > 0 && prime <= data.primes[index - 1]) throw new Error('primes must be unique and sorted in ascending order.')
  })
  if (data.n > 24) throw new Error('Visual limit: this sequence view shows up to 24 terms.')
  return { n: data.n, primes: [...data.primes] }
}

export function buildTrace({ n, primes }) {
  const ugly = [1]
  const pointers = primes.map(() => 0)
  const next = [...primes]
  const frames = []
  const snap = fields => frames.push({
    ugly: [...ugly], pointers: [...pointers], next: [...next], primes: [...primes],
    index: ugly.length - 1, value: ugly[ugly.length - 1], activePrime: null, why: '', compare: null, ...fields,
  })

  snap({ phase: 'init', activeLine: 2, index: 0, value: 1,
    why: `We do this step and repeat it until we have ${n} terms. The sequence starts with 1, and each prime's first candidate is the prime itself, times 1: ${primes.join(', ')}.`,
    message: `The sequence starts at 1. Candidates are ${primes.join(', ')}.` })
  for (let i = 1; i < n; i++) {
    const value = Math.min(...next)
    ugly.push(value)
    snap({ phase: 'candidate', activeLine: 7, index: i, value,
      why: `Each prime offers a candidate: the prime times the sequence value its pointer reads. The candidates are ${next.join(', ')}, and the smallest is ${value}, so it is term ${i + 1}.`,
      message: `${value} is the smallest candidate, so it is term ${i + 1}.` })
    primes.forEach((prime, p) => {
      if (next[p] !== value) return
      const candidate = next[p]
      pointers[p] += 1
      next[p] = prime * ugly[pointers[p]]
      snap({ phase: 'advance', activeLine: 11, index: i, value, activePrime: p,
        why: `Prime ${prime} had candidate ${candidate}, which equals the new term ${value}. Its pointer moves past ${ugly[pointers[p] - 1]} to ${ugly[pointers[p]]}, so its next candidate is ${prime} × ${ugly[pointers[p]]} = ${next[p]}.`,
        compare: { left: { label: `Prime ${prime}'s candidate`, value: candidate }, right: { label: 'New term', value }, op: '=', verdict: 'They match, so this prime moves its pointer on.' },
        message: `Prime ${prime} moves its pointer to ${ugly[pointers[p]]}; its next candidate is ${next[p]}.` })
    })
  }
  snap({ phase: 'done', activeLine: 12, index: n - 1, value: ugly[n - 1],
    why: n === 1
      ? `The loop stops here before it starts, because n is 1. The answer is the first term, ${ugly[0]}.`
      : `The loop stops here because we have produced ${n} terms. The last term, ${ugly[n - 1]}, is the answer.`,
    message: `The ${n}th super ugly number is ${ugly[n - 1]}.` })
  return { input: { n, primes: [...primes] }, result: ugly[n - 1], frames }
}

export const code = [
  'FUNCTION nthSuperUglyNumber(n, primes)',
  '  ugly ← [1]',
  '  pointer[p] ← 0 for every prime index p',
  '  next[p] ← primes[p] for every prime index p',
  '  FOR i ← 1 TO n − 1',
  '    value ← MIN(next)',
  '    APPEND value TO ugly',
  '    FOR EACH p WITH prime = primes[p]',
  '      IF next[p] = value THEN',
  '        pointer[p] ← pointer[p] + 1',
  '        next[p] ← prime × ugly[pointer[p]]',
  '  RETURN last element of ugly',
]

export const python = `def nth_super_ugly_number(n, primes):
    ugly = [1]
    pointers = [0] * len(primes)
    next_vals = list(primes)
    for _ in range(1, n):
        value = min(next_vals)
        ugly.append(value)
        for p, prime in enumerate(primes):
            if next_vals[p] == value:
                pointers[p] += 1
                next_vals[p] = prime * ugly[pointers[p]]
    return ugly[-1]`

// Python line numbers match the pseudocode line numbers, so the map is the identity.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12 }
