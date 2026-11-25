// Backtracking over prefixes. A prefix can grow by '(' while fewer than n openers are used, and
// by ')' while it has more openers than closers. A prefix of length 2n is a complete answer.
// Every branch that is pruned by these two rules is shown, because the pruning is the lesson.

export const phases = [
  { id: 'init', label: 'Start', description: 'Call backtrack on the empty prefix with no openers and no closers used yet.' },
  { id: 'enter', label: 'Enter call', description: 'Look at the current prefix: is it already 2n characters long?' },
  { id: 'record', label: 'Record answer', description: 'The prefix has 2n characters and is balanced, so it is a valid answer.' },
  { id: 'add_open', label: 'Add (', description: 'Fewer than n openers are used, so an opener may be appended.' },
  { id: 'blocked_open', label: 'No more (', description: 'All n openers are already used, so no opener may be appended.' },
  { id: 'add_close', label: 'Add )', description: 'The prefix has more openers than closers, so a closer keeps it balanced.' },
  { id: 'blocked_close', label: 'No ) here', description: 'Closers equal openers, so a closer would make the prefix invalid.' },
  { id: 'done', label: 'Return', description: 'Return every recorded combination.' },
]

// Official constraint: 1 <= n <= 8.
export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('n must be a whole number from 1 to 8.')
  const n = Number(digits)
  if (n < 1 || n > 8) throw new Error('n must be from 1 to 8.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const results = []
  const shown = prefix => prefix === '' ? '(empty)' : `"${prefix}"`
  const push = fields => frames.push({ n, current: '', open: 0, close: 0, found: results.length, latest: null, ...fields })

  push({ phase: 'init', activeLine: 10, message: `Call backtrack on the empty prefix for n = ${n}.` })

  function backtrack(current, open, close) {
    if (current.length === 2 * n) {
      results.push(current)
      push({ phase: 'record', activeLine: 5, current, open, close, found: results.length, latest: current,
        message: `${shown(current)} has ${2 * n} characters and is balanced. Record it.` })
      return
    }
    push({ phase: 'enter', activeLine: 4, current, open, close,
      message: `${shown(current)} has ${current.length} of ${2 * n} characters, so keep building.` })

    if (open < n) {
      push({ phase: 'add_open', activeLine: 7, current, open, close,
        message: `open ${open} < n ${n}, so an opener may be added.` })
      backtrack(current + '(', open + 1, close)
    } else {
      push({ phase: 'blocked_open', activeLine: 6, current, open, close,
        message: `open ${open} = n ${n}, so no more '(' can be added.` })
    }

    if (close < open) {
      push({ phase: 'add_close', activeLine: 9, current, open, close,
        message: `close ${close} < open ${open}, so a closer may be added.` })
      backtrack(current + ')', open, close + 1)
    } else {
      push({ phase: 'blocked_close', activeLine: 8, current, open, close,
        message: `close ${close} = open ${open}, so a ')' would be unmatched.` })
    }
  }

  backtrack('', 0, 0)
  push({ phase: 'done', activeLine: 11, current: '', open: n, close: n, found: results.length,
    message: `Return all ${results.length} combinations.` })
  return { input: n, result: [...results], frames }
}

export const code = [
  'FUNCTION generateParenthesis(n)',
  '  result ← empty list',
  '  FUNCTION backtrack(current, open, close)',
  '    IF length(current) = 2n THEN',
  '      ADD current TO result; RETURN',
  '    IF open < n THEN',
  '      backtrack(current + "(", open + 1, close)',
  '    IF close < open THEN',
  '      backtrack(current + ")", open, close + 1)',
  '  backtrack("", 0, 0)',
  '  RETURN result',
]

export const python = `def generate_parenthesis(n):
    result = []
    def backtrack(current, open_count, close_count):
        if len(current) == 2 * n:
            result.append(current)
            return
        if open_count < n:
            backtrack(current + '(', open_count + 1, close_count)
        if close_count < open_count:
            backtrack(current + ')', open_count, close_count + 1)
    backtrack('', 0, 0)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12 }
