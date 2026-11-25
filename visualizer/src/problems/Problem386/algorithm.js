// Depth-first walk over decimal prefixes: visit a number, then try its children num*10+0 .. num*10+9 in order.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty result list and the bound n.' },
  { id: 'start', label: 'Start root', description: 'Each root 1 to 9 begins a depth-first walk, unless it is larger than n.' },
  { id: 'visit', label: 'Record number', description: 'The current prefix is a valid number, so append it to the result.' },
  { id: 'descend', label: 'Try child', description: 'Append a digit to the current number and visit that child.' },
  { id: 'break', label: 'Stop digits', description: 'This child exceeds n, and so do all later digits, so stop this loop.' },
  { id: 'complete', label: 'Complete', description: 'Return the numbers in lexicographical order.' },
]

// Official constraint (verified against local reference): 1 <= n <= 5 * 10^4.
// Visual limit: the decimal tree and frame snapshots are shown for n up to 200 (labelled).
const VISUAL_LIMIT = 200

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter a whole number n.')
  const n = Number(raw)
  if (n < 1) throw new Error('n must be at least 1.')
  if (n > VISUAL_LIMIT) throw new Error(`Visual limit: n is shown up to ${VISUAL_LIMIT} (the official limit is 50000).`)
  return n
}

export function buildTrace(n) {
  const frames = []
  const result = []
  const push = fields => frames.push({ n, num: null, child: null, depth: 0, result: [...result], ...fields })

  push({ phase: 'init', activeLine: 2, message: `Empty result; every number must be at most ${n}.` })

  function visit(num, depth) {
    result.push(num)
    push({ phase: 'visit', activeLine: 8, num, depth, message: `Record ${num}.` })
    for (let digit = 0; digit <= 9; digit++) {
      const child = num * 10 + digit
      if (child > n) {
        push({ phase: 'break', activeLine: 10, num, child, depth, message: `${child} is greater than ${n}, so stop trying larger digits after ${num}.` })
        break
      }
      push({ phase: 'descend', activeLine: 11, num, child, depth, message: `Try ${child} as the next digit after ${num}.` })
      visit(child, depth + 1)
    }
  }

  for (let start = 1; start <= 9; start++) {
    if (start > n) {
      push({ phase: 'start', activeLine: 4, num: start, message: `${start} is greater than ${n}: no more roots.` })
      break
    }
    push({ phase: 'start', activeLine: 5, num: start, child: start, depth: 1, message: `Start a walk at root ${start}.` })
    visit(start, 1)
  }

  push({ phase: 'complete', activeLine: 6, result: [...result], message: `Done: ${result.length} numbers in lexicographical order.` })
  return { input: n, result: [...result], frames }
}

export const code = [
  'FUNCTION lexicalOrder(n)',
  '  result ← empty list',
  '  FOR start FROM 1 TO 9',
  '    IF start > n THEN BREAK',
  '    visit(start)',
  '  RETURN result',
  'FUNCTION visit(num)',
  '  APPEND num TO result',
  '  FOR d FROM 0 TO 9',
  '    IF num × 10 + d > n THEN BREAK',
  '    visit(num × 10 + d)',
]

export const python = `def lexical_order(n):
    result = []
    def visit(num):
        result.append(num)
        for d in range(10):
            if num * 10 + d > n:
                break
            visit(num * 10 + d)
    for start in range(1, min(9, n) + 1):
        visit(start)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 9, 4: 9, 5: 10, 6: 11, 7: 3, 8: 4, 9: 5, 10: 6, 11: 8 }
