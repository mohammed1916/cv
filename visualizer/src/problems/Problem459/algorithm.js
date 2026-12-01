// Repeated Substring Pattern: a string is repeated when a proper prefix whose length divides n,
// repeated n / length times, rebuilds the whole string.

// Visual limit (not an official constraint): the character cells are drawn for at most this many.
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'start', label: 'Read length', description: 'Read n. Candidate pattern lengths run from 1 to n / 2, because the whole string does not count.' },
  { id: 'length', label: 'Candidate length', description: 'Consider a candidate pattern length.' },
  { id: 'skip', label: 'Not a divisor', description: 'The length does not divide n, so no whole number of copies fits.' },
  { id: 'extract', label: 'Take prefix', description: 'Take the first len characters as the candidate pattern.' },
  { id: 'compare', label: 'Rebuild and compare', description: 'Repeat the pattern n / len times and compare it with s.' },
  { id: 'found', label: 'Repeat found', description: 'The rebuilt string equals s, so s is a repeated pattern.' },
  { id: 'done', label: 'Complete', description: 'No candidate length rebuilt s.' },
]

// Official constraints: 1 <= s.length <= 10^4, lowercase English letters only.
export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (s.length === 0) throw new Error('Enter at least one lowercase letter.')
  if (!/^[a-z]+$/.test(s)) throw new Error('Use lowercase English letters only.')
  if (s.length > 10000) throw new Error('The string may have at most 10^4 characters.')
  if (s.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} characters are drawn.`)
  return s
}

export function buildTrace(s) {
  const n = s.length
  const frames = []
  const tried = [] // { length, status } with status 'skipped' | 'mismatch' | 'match'
  let length = null
  let pattern = null
  let rebuilt = null

  const snap = fields => frames.push({
    s,
    n,
    length,
    pattern,
    rebuilt,
    tried: tried.map(entry => ({ ...entry })),
    ...fields,
  })

  snap({ phase: 'start', activeLine: 2, why: 'We do this step and repeat it until a candidate length rebuilds s or the lengths run out. First n is read. Candidates run from 1 to n / 2, because a repeat needs at least two copies.', message: `n = ${n}. Try lengths 1 to ${Math.floor(n / 2)}; the whole string is not a repeat of itself.` })

  for (let candidate = 1; candidate <= Math.floor(n / 2); candidate++) {
    length = candidate
    pattern = null
    rebuilt = null
    snap({ phase: 'length', activeLine: 3, why: `Candidate length ${candidate} is tried next. Only lengths that divide n can tile the string, so the first check is whether ${candidate} divides ${n} evenly.`, message: `Candidate length ${candidate}.` })

    if (n % candidate !== 0) {
      tried.push({ length: candidate, status: 'skipped' })
      snap({ phase: 'skip', activeLine: 4,
        why: `${n} mod ${candidate} is not zero, so the copies cannot fill the string exactly. The loop backtracks to the next candidate without building anything.`,
        compare: { left: { label: `${n} mod ${candidate}`, value: n % candidate }, right: { label: 'required', value: 0 }, op: '≠', verdict: 'Not zero, so this length is skipped.' },
        message: `${n} is not divisible by ${candidate}: skip.` })
      continue
    }

    pattern = s.slice(0, candidate)
    snap({ phase: 'extract', activeLine: 5, why: `The first ${candidate} characters of s form the candidate block. Repeating this block must rebuild s, so it is the only block to test at this length.`, message: `Pattern "${pattern}" is the first ${candidate} characters.` })

    rebuilt = pattern.repeat(n / candidate)
    const matches = rebuilt === s
    tried.push({ length: candidate, status: matches ? 'match' : 'mismatch' })
    snap({
      phase: matches ? 'found' : 'compare', activeLine: 6, found: matches || undefined,
      why: matches
        ? `The loop stops here because repeating "${pattern}" ${n / candidate} times gives s exactly. s is a repeat, so the result is true.`
        : `The rebuilt string does not equal s, so length ${candidate} fails. The loop backtracks and tries the next candidate length.`,
      compare: { left: { label: 'rebuilt', value: rebuilt }, right: { label: 's', value: s }, op: matches ? '=' : '≠', verdict: matches ? 'Equal, so s is a repeat.' : 'Different, so this length fails.' },
      result: matches ? true : undefined,
      message: matches
        ? `"${pattern}" repeated ${n / candidate} times equals s. Result: true.`
        : `"${pattern}" repeated ${n / candidate} times is "${rebuilt.length > 24 ? `${rebuilt.slice(0, 24)}…` : rebuilt}", not s.`,
    })
    if (matches) return { input: s, result: true, frames }
  }

  length = null
  pattern = null
  rebuilt = null
  snap({ phase: 'done', activeLine: 7, result: false, why: 'The loop stops here because every candidate length has been tried and none rebuilt s. The result is false.', message: 'No candidate length rebuilt s. Result: false.' })
  return { input: s, result: false, frames }
}

export const code = [
  'FUNCTION repeatedSubstringPattern(s)',
  '  n ← length(s)',
  '  FOR len ← 1 TO n / 2',
  '    IF n mod len ≠ 0 THEN CONTINUE',
  '    pattern ← first len characters of s',
  '    IF pattern repeated (n / len) times = s THEN RETURN true',
  '  RETURN false',
]

export const python = `def repeated_substring_pattern(s):
    n = len(s)
    for length in range(1, n // 2 + 1):
        if n % length != 0:
            continue
        pattern = s[:length]
        if pattern * (n // length) == s:
            return True
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 9 }
