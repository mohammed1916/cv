// Sieve of Eratosthenes: mark multiples of each prime from i*i upward; count the survivors.
// Official constraint (checked against the local statement archive): 0 <= n <= 5 * 10^6.
// Visual limit (not a solver limit): this page traces n up to VISUAL_N_LIMIT, because each frame copies the whole grid.
export const VISUAL_N_LIMIT = 200

export const phases = [
  { id: 'init', label: 'Start', description: 'Read n. Numbers below n are the only candidates.' },
  { id: 'setup', label: 'Set up grid', description: 'Start with every candidate marked as possibly prime, then mark 0 and 1 as not prime.' },
  { id: 'outer', label: 'Choose i', description: 'Check the next i whose square is still below n.' },
  { id: 'skip', label: 'Skip composite', description: 'i was already marked, so it has a smaller prime factor and cannot start a new sieve pass.' },
  { id: 'mark', label: 'Mark multiple', description: 'Mark j, a multiple of the prime i, as not prime. Multiples below i*i were marked by smaller primes.' },
  { id: 'done', label: 'Complete', description: 'Count the candidates that are still marked as prime.' },
]

export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('Enter n as a whole number.')
  const n = Number(digits)
  if (n > 5_000_000) throw new Error('n must be at most 5,000,000.')
  if (n > VISUAL_N_LIMIT) throw new Error(`This visual traces n up to ${VISUAL_N_LIMIT}. The official limit is 5,000,000.`)
  return n
}

export function buildTrace(n) {
  const frames = []
  // Each frame carries its own copy of the grid, so earlier frames never change.
  const grid = (isPrime, current, final) => isPrime.map((flag, index) => {
    if (!flag) return 'composite'
    if (final || (current !== null && index < current)) return 'prime'
    return 'open'
  })
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: extra.why ?? null,
    compare: extra.compare ?? null,
    n,
    i: extra.i ?? null,
    j: extra.j ?? null,
    states: extra.isPrime ? grid(extra.isPrime, extra.i ?? null, extra.final === true) : [],
    count: extra.count ?? null,
  })

  push('init', 1, `Count the primes below ${n}.`, {
    why: `We do this step and repeat it until i × i is no longer below ${n}. Each round crosses out the multiples of one prime, and the survivors are the primes.`,
  })
  if (n <= 2) {
    push('done', 2, `n is ${n}, so there are no primes below it. Result 0.`, {
      count: 0,
      why: `The loop stops here before it starts because n is ${n}, which is at most 2. No number below ${n} can be prime, so the answer is 0.`,
    })
    return { input: n, result: 0, frames }
  }

  const isPrime = Array(n).fill(true)
  push('setup', 3, `Mark every number from 0 to ${n - 1} as possibly prime.`, {
    isPrime,
    why: `Every number from 0 to ${n - 1} starts as a candidate. Nothing has been crossed out yet, so all ${n} cells are open.`,
  })
  isPrime[0] = false
  isPrime[1] = false
  push('setup', 4, '0 and 1 are not prime.', {
    isPrime,
    why: '0 and 1 are not prime by definition, so they are crossed out before the sieve starts.',
  })

  for (let i = 2; i * i < n; i++) {
    push('outer', 5, `i = ${i}: its square ${i * i} is below ${n}, so sieve from it.`, {
      isPrime,
      i,
      why: `Check whether i = ${i} still needs a sieve pass. Its square is ${i * i}, and that is compared with n = ${n}.`,
      compare: { left: { label: 'i × i', value: i * i }, right: { label: 'n', value: n }, op: '<', verdict: 'Still below n, so i may start a pass.' },
    })
    if (!isPrime[i]) {
      push('skip', 6, `${i} is already marked, so skip it.`, {
        isPrime,
        i,
        why: `${i} was crossed out by a smaller prime's pass, so it has a smaller prime factor. It cannot start a new pass, so it is skipped.`,
        compare: { left: { label: `isPrime[${i}]`, value: 'not prime' }, right: { label: 'Needed to sieve', value: 'prime' }, op: '≠', verdict: 'Not prime, so skip it.' },
      })
      continue
    }
    push('outer', 6, `${i} is still marked, so it is prime. Mark its multiples.`, {
      isPrime,
      i,
      why: `${i} is still open, so no smaller prime divides it. That makes ${i} prime, and its multiples start at ${i * i}.`,
      compare: { left: { label: `isPrime[${i}]`, value: 'prime' }, right: { label: 'Needed to sieve', value: 'prime' }, op: '=', verdict: 'Prime, so mark its multiples.' },
    })
    for (let j = i * i; j < n; j += i) {
      isPrime[j] = false
      push('mark', 8, `Mark ${j}, a multiple of ${i}, as not prime.`, {
        isPrime,
        i,
        j,
        why: `${j} is ${j / i} times ${i}, so it has the factor ${i} and is not prime. Multiples below ${i * i} were crossed out by smaller primes.`,
        compare: { left: { label: 'j', value: j }, right: { label: 'n', value: n }, op: '<', verdict: 'Still below n, so cross it out.' },
      })
    }
  }

  const result = isPrime.filter(Boolean).length
  push('done', 9, `Done. ${result} primes below ${n}.`, {
    isPrime,
    i: null,
    final: true,
    count: result,
    why: `The loop stops here because i × i is no longer below ${n}. Every composite below ${n} has been crossed out, so the ${result} open cells are the answer.`,
  })
  return { input: n, result, frames }
}

export const code = [
  'FUNCTION countPrimes(n)',
  '  IF n <= 2 THEN RETURN 0',
  '  isPrime ← n booleans, all TRUE',
  '  isPrime[0] ← isPrime[1] ← FALSE',
  '  FOR i FROM 2 WHILE i × i < n',
  '    IF isPrime[i] THEN',
  '      FOR j FROM i × i TO n − 1 STEP i',
  '        isPrime[j] ← FALSE',
  '  RETURN count of TRUE in isPrime',
]

export const python = `def count_primes(n):
    if n <= 2:
        return 0
    is_prime = [True] * n
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, n, i):
                is_prime[j] = False
    return sum(is_prime)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10 }
