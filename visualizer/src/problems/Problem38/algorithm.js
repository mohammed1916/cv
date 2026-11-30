// Each term describes the runs of digits in the previous term: "11" for one 1 is read as "21" (two 1s),
// then "1211" (one 2, one 1), and so on. Term 1 is "1".

export const phases = [
  { id: 'init', label: 'Start', description: 'Term 1 is "1".' },
  { id: 'iteration', label: 'Next term', description: 'Read the previous term from left to right and start a new term.' },
  { id: 'count_digit', label: 'Count run', description: 'Measure the run of equal digits that starts at the current position.' },
  { id: 'append', label: 'Append count', description: 'Write the run length followed by its digit into the new term.' },
  { id: 'done', label: 'Complete', description: 'Return term n.' },
]

// Input is a whole number from 1 to 30 (official constraint).
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Enter a whole number n from 1 to 30.')
  const n = Number(trimmed)
  if (n < 1 || n > 30) throw new Error('n must be between 1 and 30.')
  return n
}

// Visual limit (not a solver limit): one frame per run and per step, so very long traces stop early.
export const MAX_FRAMES = 60000

export function buildTrace(n) {
  const frames = []
  const push = fields => {
    if (frames.length >= MAX_FRAMES) throw new Error(`Visual limit: this trace would exceed ${MAX_FRAMES} steps.`)
    frames.push({ step: 1, source: '', next: '', i: null, j: null, digit: null, count: null, ...fields })
  }
  let term = '1'
  push({ phase: 'init', activeLine: 2, why: 'Term 1 is the starting point, and every later term describes the one before it.', source: term, next: term, message: 'Term 1 is "1".' })
  for (let k = 2; k <= n; k++) {
    const previous = term
    push({ phase: 'iteration', activeLine: 3, why: `Term ${k - 1} is "${previous}", so its runs are read from left to right to build term ${k}.`, step: k, source: previous, next: '', message: `Describe term ${k - 1} to build term ${k}.` })
    const parts = []
    let i = 0
    while (i < previous.length) {
      let j = i
      while (j < previous.length && previous[j] === previous[i]) j++
      const count = j - i
      push({ phase: 'count_digit', activeLine: 7, why: `The digit ${previous[i]} repeats ${count} time${count === 1 ? '' : 's'} from position ${i + 1}, so this run is counted before it is written.`, compare: { left: { label: 'Run end', value: j }, right: { label: 'Term length', value: previous.length }, op: j < previous.length ? '<' : '=', verdict: j < previous.length ? 'The term continues past this run.' : 'This run reaches the end of the term.' }, step: k, source: previous, next: parts.join(''), i, j, digit: previous[i], count,
        message: `The run of ${previous[i]} from position ${i + 1} has length ${count}.` })
      parts.push(`${count}${previous[i]}`)
      push({ phase: 'append', activeLine: 8, why: `Writing the count ${count} before the digit ${previous[i]} records this run as "${count}${previous[i]}".`, step: k, source: previous, next: parts.join(''), i, j, digit: previous[i], count,
        message: `Append ${count}${previous[i]} to term ${k}.` })
      i = j
    }
    term = parts.join('')
    push({ phase: 'iteration', activeLine: 10, why: `Term ${k} is complete with length ${term.length}, so it becomes the source for the next step.`, step: k, source: previous, next: term, message: `Term ${k} is "${term}".` })
  }
  push({ phase: 'done', activeLine: 11, why: `All steps are finished, and term ${n} has length ${term.length}, so it is the answer.`, step: n, source: term, next: term, message: `Term ${n} is "${term}".` })
  return { input: n, result: term, frames }
}

export const code = [
  'FUNCTION countAndSay(n)',
  '  term ← "1"',
  '  FOR step ← 2 TO n DO',
  '    parts ← empty list, i ← 0',
  '    WHILE i < length(term) DO',
  '      j ← i',
  '      WHILE j < length(term) AND term[j] = term[i] DO j ← j + 1',
  '      APPEND (j - i) followed by term[i] TO parts',
  '      i ← j',
  '    term ← join(parts)',
  '  RETURN term',
]

export const python = `def count_and_say(n):
    term = '1'
    for _ in range(n - 1):
        parts = []
        i = 0
        while i < len(term):
            j = i
            while j < len(term) and term[j] == term[i]:
                j += 1
            parts.append(str(j - i) + term[i])
            i = j
        term = ''.join(parts)
    return term`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 10, 9: 11, 10: 12, 11: 13 }
