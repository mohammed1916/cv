// Factorial number system: the zero-based rank selects a block of (n-1-position)! permutations
// for each position, and the block index picks the digit that owns that block.

export const phases = [
  { id: 'init', label: 'Factorials and pool', description: 'Compute the factorials needed for the block sizes and list the digits still available.' },
  { id: 'adjust', label: 'Zero-based rank', description: 'Convert the one-based rank to a zero-based rank so block indices start at 0.' },
  { id: 'calc', label: 'Choose block', description: 'Each remaining digit owns one block of (n-1-position)! permutations. The rank selects the block.' },
  { id: 'select', label: 'Append digit', description: 'Append the digit that owns the selected block to the answer.' },
  { id: 'remove', label: 'Remove from pool', description: 'That digit is used, so it leaves the pool.' },
  { id: 'update', label: 'Rank inside block', description: 'Keep the remainder: the rank of the target inside the chosen block.' },
  { id: 'done', label: 'Complete', description: 'The collected digits are the answer.' },
]

export function factorial(value) {
  let product = 1
  for (let i = 2; i <= value; i++) product *= i
  return product
}

// Official constraints: 1 <= n <= 9 and 1 <= k <= n!.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object with integer n and k, for example {"n": 3, "k": 2}.')
  }
  const n = value?.n
  const k = value?.k
  if (!Number.isInteger(n) || n < 1 || n > 9) throw new Error('n must be an integer from 1 to 9.')
  const total = factorial(n)
  if (!Number.isInteger(k) || k < 1 || k > total) throw new Error(`k must be an integer from 1 to ${total} for n = ${n}.`)
  return { n, k }
}

export function buildTrace({ n, k }) {
  const frames = []
  const factorials = [1]
  for (let i = 1; i < n; i++) factorials.push(factorials[i - 1] * i)
  const pool = Array.from({ length: n }, (_, i) => i + 1)
  const result = []
  let rank = k

  // Every frame copies the state it shows, so earlier frames never change when later steps run.
  const emit = fields => frames.push({
    n,
    origK: k,
    rank,
    factorial: [...factorials],
    pool: [...pool],
    result: [...result],
    position: result.length,
    block: null,
    exponent: null,
    index: -1,
    chosen: null,
    buckets: [],
    why: '',
    compare: null,
    ...fields,
  })

  emit({ phase: 'init', activeLine: 2, message: `Factorials 0! to ${n - 1}! are [${factorials.join(', ')}].`,
    why: 'Block sizes come from factorials, so the table of factorials is built first.' })
  rank = k - 1
  emit({ phase: 'adjust', activeLine: 3, message: `Zero-based rank: k - 1 = ${k} - 1 = ${rank}.`,
    why: 'Subtracting one turns the one-based rank into a zero-based block index.',
    compare: { left: { label: 'Rank k', value: k }, right: { label: 'Zero-based rank', value: rank }, op: '-1', verdict: 'Shifted to zero-based.' } })
  emit({ phase: 'init', activeLine: 4, message: `Pool of available digits: [${pool.join(', ')}].`,
    why: `All ${n} digits are unused, so each one is a candidate for the first position.` })
  emit({ phase: 'init', activeLine: 5, message: 'The answer starts empty.',
    why: `Nothing is chosen yet, and ${n} positions must be filled.` })

  for (let position = 0; position < n; position++) {
    const block = factorials[n - 1 - position]
    emit({ phase: 'calc', activeLine: 7, block, exponent: n - 1 - position, message: `Position ${position + 1}: each remaining digit owns a block of ${n - 1 - position}! = ${block} permutations.`,
      why: `Each of the ${pool.length} remaining digits starts a block of ${block} arrangements, because ${n - 1 - position} positions follow this one.` })

    const index = Math.floor(rank / block)
    const buckets = pool.map((digit, j) => ({
      digit,
      index: j,
      start: j * block,
      end: (j + 1) * block - 1,
      state: j === index ? 'target' : j < index ? 'skipped' : 'beyond',
    }))
    emit({ phase: 'calc', activeLine: 8, block, exponent: n - 1 - position, index, buckets, message: `index = floor(${rank} / ${block}) = ${index}, so the block of digit ${pool[index]} holds the target.`,
      why: `${rank} ÷ ${block} = ${index} whole blocks skipped, so digit ${pool[index]} owns the target.`,
      compare: { left: { label: 'Rank', value: rank }, right: { label: 'Block size', value: block }, op: '÷', verdict: `Whole blocks skipped: ${index}.` } })

    const digit = pool[index]
    result.push(digit)
    emit({ phase: 'select', activeLine: 9, block, exponent: n - 1 - position, index, chosen: digit, buckets, message: `Append ${digit}. Answer so far: ${result.join('')}.`,
      why: `Digit ${digit} owns block ${index}, so it is digit ${position + 1} of the answer.` })

    pool.splice(index, 1)
    emit({ phase: 'remove', activeLine: 10, block, exponent: n - 1 - position, chosen: digit, message: `Remove ${digit} from the pool. Remaining: [${pool.join(', ')}].`,
      why: `${digit} is used, so ${pool.length} digits remain for the other ${pool.length} positions.` })

    const previous = rank
    rank = previous % block
    emit({ phase: 'update', activeLine: 11, block, exponent: n - 1 - position, message: `Rank inside the block: ${previous} mod ${block} = ${rank}.`,
      why: `${previous} mod ${block} = ${rank}: the target is rank ${rank} inside the chosen block.`,
      compare: { left: { label: 'Previous rank', value: previous }, right: { label: 'Block size', value: block }, op: 'mod', verdict: `Remainder ${rank} stays in the block.` } })
  }

  const answer = result.join('')
  emit({ phase: 'done', activeLine: 12, rank, message: `Done. The answer is "${answer}".`,
    why: `All ${n} positions have a digit, so "${answer}" is permutation ${k}.` })
  return { input: { n, k }, result: answer, frames }
}

export const code = [
  'FUNCTION kthPermutation(n, k)',
  '  factorial[i] ← i! for i from 0 to n - 1',
  '  k ← k - 1',
  '  pool ← [1, 2, ..., n]',
  '  result ← empty list',
  '  FOR position FROM 0 TO n - 1',
  '    block ← factorial[n - 1 - position]',
  '    index ← k DIV block',
  '    APPEND pool[index] TO result',
  '    REMOVE pool[index]',
  '    k ← k MOD block',
  '  RETURN result as a string',
]

export const python = `def get_permutation(n, k):
    factorial = [1]
    for i in range(1, n):
        factorial.append(factorial[-1] * i)
    k -= 1
    pool = list(range(1, n + 1))
    result = []
    for position in range(n):
        block = factorial[n - 1 - position]
        index = k // block
        result.append(pool[index])
        pool.pop(index)
        k %= block
    return ''.join(map(str, result))`

// Pseudocode line -> Python line for every line that a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14 }
