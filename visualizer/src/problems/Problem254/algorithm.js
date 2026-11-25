// Factor combinations: trial division from the smallest factor, recursing on the quotient.
// Official bounds for this problem are NOT verified against a local raw statement (see the report).

// Visual limit only: each frame copies the answer list, so the workspace caps n. The solver has no cap.
export const MAX_VISUAL_N = 1000000

export const phases = [
  { id: 'init', label: 'Start', description: 'Search for factor combinations of n, starting from factor 2.' },
  { id: 'try', label: 'Try factor', description: 'Check the next candidate while factor × factor is at most the remaining value.' },
  { id: 'skip', label: 'Not a divisor', description: 'The candidate does not divide the remaining value, so try the next one.' },
  { id: 'found', label: 'Record pair', description: 'The candidate divides the remaining value: record [factor, remaining / factor].' },
  { id: 'descend', label: 'Recurse', description: 'Split the quotient further, using factors no smaller than the current factor.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded combination.' },
]

export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Enter one positive integer n.')
  const n = Number(trimmed)
  if (n < 1) throw new Error('n must be at least 1.')
  if (n > MAX_VISUAL_N) throw new Error(`Visual limit: n is capped at ${MAX_VISUAL_N} so frames stay small. The solver itself has no cap.`)
  return n
}

export function buildTrace(n) {
  const frames = []
  const answer = []
  const snap = fields => frames.push({ ...fields, answer: answer.map(combo => [...combo]) })

  snap({ phase: 'init', activeLine: 2, remaining: n, factor: null, path: [],
    message: `Search factor combinations of ${n}. Factors must lie in [2, n − 1].` })

  // `prefix` holds the factors already chosen; `remaining` is the value still to split.
  const search = (remaining, start, prefix) => {
    for (let factor = start; factor * factor <= remaining; factor += 1) {
      snap({ phase: 'try', activeLine: 4, remaining, factor, path: [...prefix],
        message: `Try factor ${factor}: ${factor} × ${factor} ≤ ${remaining}.` })
      if (remaining % factor !== 0) {
        snap({ phase: 'skip', activeLine: 5, remaining, factor, path: [...prefix],
          message: `${factor} does not divide ${remaining}.` })
        continue
      }
      const pair = [...prefix, factor, remaining / factor]
      answer.push(pair)
      snap({ phase: 'found', activeLine: 6, remaining, factor, path: [...prefix],
        message: `${factor} divides ${remaining}: record ${pair.join(' × ')}.` })
      snap({ phase: 'descend', activeLine: 7, remaining: remaining / factor, factor, path: [...prefix, factor],
        message: `Split ${remaining / factor} further, using factors from ${factor} upward.` })
      search(remaining / factor, factor, [...prefix, factor])
    }
  }

  if (n > 1) {
    search(n, 2, [])
  } else {
    snap({ phase: 'skip', activeLine: 8, remaining: n, factor: null, path: [],
      message: `${n} has no factorization with factors in [2, n − 1].` })
  }
  snap({ phase: 'done', activeLine: 9, remaining: n, factor: null, path: [],
    message: `Done. ${answer.length} combination(s).` })
  return { input: n, result: answer.map(combo => [...combo]), frames }
}

export const code = [
  'FUNCTION getFactors(n)',
  '  answer ← empty list',
  '  FUNCTION search(remaining, start, path)',
  '    FOR factor FROM start WHILE factor × factor ≤ remaining',
  '      IF remaining MOD factor = 0 THEN',
  '        ADD path + [factor, remaining / factor] TO answer',
  '        search(remaining / factor, factor, path + [factor])',
  '  IF n > 1 THEN search(n, 2, empty path)',
  '  RETURN answer',
]

export const python = `from math import isqrt

def get_factors(n):
    answer = []
    def search(remaining, start, path):
        for factor in range(start, isqrt(remaining) + 1):
            if remaining % factor == 0:
                answer.append(path + [factor, remaining // factor])
                search(remaining // factor, factor, path + [factor])
    if n > 1:
        search(n, 2, [])
    return answer`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 12 }
