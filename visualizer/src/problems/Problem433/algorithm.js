// Breadth-first search over gene strings: each step changes one letter, and every visited
// gene must be in the bank. The first time the end gene is produced, its step count is the answer.

export const BASES = ['A', 'C', 'G', 'T']

export const phases = [
  { id: 'start', label: 'Start', description: 'Queue the start gene with 0 mutations and put the bank into a set for lookup.' },
  { id: 'dequeue', label: 'Dequeue', description: 'Take the oldest gene from the queue; all genes with fewer mutations were already processed.' },
  { id: 'mutate', label: 'Try a letter', description: 'Change one position to a different letter and check whether the result is a bank gene.' },
  { id: 'enqueue', label: 'Enqueue', description: 'A new bank gene is unseen, so mark it visited and queue it one mutation further.' },
  { id: 'found', label: 'Reached end', description: 'The end gene was produced; the step count of its parent plus one is the answer.' },
  { id: 'fail', label: 'No path', description: 'The queue is empty without reaching the end gene, so no sequence of mutations exists.' },
]

// Official constraints (local statement cache, verified): genes are exactly 8 letters from
// A, C, G, T, and the bank holds 0 to 10 genes.
const WHY = {
  start: 'Setting up the queue and bank set lets every later check be a quick lookup.',
  dequeue: 'The queue is first-in first-out, so the oldest gene has the fewest mutations.',
  mutate: 'Each one-letter change is a possible next gene, and it counts only if the bank holds it.',
  enqueue: 'A new bank gene is queued once, one mutation further than its parent.',
  found: 'The first time the end gene is produced, this is the fewest mutations possible.',
  fail: 'Every reachable bank gene was tried, and the end gene never appeared.',
}

const GENE_PATTERN = /^[ACGT]{8}$/
const MAX_BANK = 10

// Notation: start gene, end gene, then bank genes, separated by spaces or commas.
export function parseInput(text) {
  const tokens = String(text ?? '').trim().split(/[\s,]+/).filter(Boolean)
  if (tokens.length < 2) throw new Error('Give the start gene and the end gene, then the bank genes.')
  const [start, end, ...bank] = tokens
  for (const gene of [start, end, ...bank]) {
    if (!GENE_PATTERN.test(gene)) throw new Error(`"${gene}" must be exactly 8 letters, each A, C, G or T.`)
  }
  if (bank.length > MAX_BANK) throw new Error(`The bank holds at most ${MAX_BANK} genes.`)
  return { start, end, bank }
}

export function buildTrace(parsed) {
  const { start, end, bank } = parsed
  const frames = []
  const bankSet = new Set(bank)
  const pending = [{ gene: start, steps: 0 }]
  const visited = [start]
  const visitedSet = new Set([start])
  let head = 0

  // Each frame is a full snapshot of the queue and visited list at that moment.
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: WHY[phase],
    current: null,
    candidate: null,
    outcome: null,
    queue: pending.slice(head).map(entry => ({ ...entry })),
    visited: [...visited],
    ...extra,
  })

  snap('start', 1, `Find the fewest one-letter mutations from ${start} to ${end}.`)
  if (start === end) {
    snap('found', 2, 'Start equals end, so 0 mutations are needed.', { result: 0,
      why: 'The start and end genes are the same, so no mutation is needed.',
      compare: { left: { label: 'Start gene', value: start }, right: { label: 'End gene', value: end }, op: '=', verdict: 'Same gene, so 0 mutations.' } })
    return { input: parsed, result: 0, frames }
  }
  snap('start', 3, `Store the ${bankSet.size} distinct bank genes in a set for fast lookup. Queue ${start} with 0 mutations.`)

  while (head < pending.length) {
    const { gene, steps } = pending[head++]
    snap('dequeue', 5, `Take ${gene} from the front of the queue. It is ${steps} mutations from the start.`, { current: gene })
    for (let index = 0; index < gene.length; index++) {
      for (const letter of BASES) {
        if (letter === gene[index]) continue
        const next = gene.slice(0, index) + letter + gene.slice(index + 1)
        const candidate = { index, letter, gene: next }
        snap('mutate', 7, `Change position ${index + 1} of ${gene} to ${letter}, giving ${next}.`, { current: gene, candidate })
        if (!bankSet.has(next) || visitedSet.has(next)) {
          const outcome = bankSet.has(next) ? 'visited' : 'not-in-bank'
          snap('mutate', 8, bankSet.has(next) ? `${next} was already visited, so skip it.` : `${next} is not in the bank, so skip it.`,
            { current: gene, candidate, outcome })
          continue
        }
        if (next === end) {
          snap('found', 9, `${next} is the end gene, reached after ${steps + 1} mutations.`,
            { current: gene, candidate: { ...candidate, outcome: 'found' }, outcome: 'found', result: steps + 1,
              compare: { left: { label: 'New gene', value: next }, right: { label: 'End gene', value: end }, op: '=', verdict: 'Matches the end, so we stop.' } })
          return { input: parsed, result: steps + 1, frames }
        }
        visitedSet.add(next)
        visited.push(next)
        pending.push({ gene: next, steps: steps + 1 })
        snap('enqueue', 10, `${next} is a bank gene we have not seen. Queue it at ${steps + 1} mutations.`,
          { current: gene, candidate, outcome: 'enqueued' })
      }
    }
  }

  snap('fail', 11, 'The queue ran out before reaching the end gene, so there is no path. The answer is -1.', { result: -1 })
  return { input: parsed, result: -1, frames }
}

export const code = [
  'FUNCTION minMutation(start, end, bank)',
  '  IF start = end THEN RETURN 0',
  '  bankSet ← set(bank); queue ← [(start, 0)]; visited ← {start}',
  '  WHILE queue is not empty:',
  '    gene, steps ← remove the front of queue',
  '    FOR EACH position i, and each letter ≠ gene[i] in A, C, G, T:',
  '      next ← gene with position i replaced by letter',
  '      IF next is not in bankSet OR next is visited: CONTINUE',
  '      IF next = end THEN RETURN steps + 1',
  '      mark next visited; append (next, steps + 1) to queue',
  '  RETURN -1',
]

export const python = `from collections import deque

def min_mutation(start, end, bank):
    if start == end:
        return 0
    bank_set = set(bank)
    queue = deque([(start, 0)])
    visited = {start}
    while queue:
        gene, steps = queue.popleft()
        for i in range(len(gene)):
            for letter in 'ACGT':
                if letter == gene[i]:
                    continue
                nxt = gene[:i] + letter + gene[i + 1:]
                if nxt not in bank_set or nxt in visited:
                    continue
                if nxt == end:
                    return steps + 1
                visited.add(nxt)
                queue.append((nxt, steps + 1))
    return -1`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = {
  1: 3,
  2: 4,
  3: 6,
  5: 10,
  7: 15,
  8: 16,
  9: 18,
  10: 20,
  11: 22,
}
