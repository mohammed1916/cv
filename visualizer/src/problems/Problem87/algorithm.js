// Decide whether s2 is a scramble of s1 by splitting both strings at the same place and
// trying each orientation. Results are memoised on the pair of substrings.
export const phases = [
  { id: 'check', label: 'Check pair', description: 'Enter the question: can the first substring become the second one?' },
  { id: 'memo', label: 'Memo hit', description: 'This pair was already answered, so reuse the stored answer.' },
  { id: 'base', label: 'Equal', description: 'Identical substrings are trivially scrambles of each other.' },
  { id: 'char_check', label: 'Letter counts', description: 'Different sorted letters rule the pair out before any split is tried.' },
  { id: 'recurse', label: 'Split', description: 'Try a split point, first keeping the orientation and then swapping the two halves.' },
  { id: 'not_found', label: 'No split works', description: 'Every split and orientation failed, so store false.' },
  { id: 'done', label: 'Answer', description: 'Report the answer for the full strings.' },
]

// Official constraints: lowercase letters, equal lengths, and length 1..30.
// The walkthrough shows at most 8 letters so the whole recursion stays readable (visual limit).
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON, for example {"s1":"great","s2":"rgeat"}.')
  }
  const { s1, s2 } = data ?? {}
  if (typeof s1 !== 'string' || typeof s2 !== 'string') throw new Error('Input needs string fields s1 and s2.')
  if (!/^[a-z]+$/.test(s1) || !/^[a-z]+$/.test(s2)) throw new Error('s1 and s2 must use lowercase English letters only.')
  if (s1.length !== s2.length) throw new Error('s1 and s2 must have the same length.')
  if (s1.length > 30) throw new Error('The official limit is 30 letters.')
  if (s1.length > 8) throw new Error('Visual limit: the walkthrough shows at most 8 letters so the full recursion stays readable. The official limit is 30.')
  return { s1, s2 }
}

const sortLetters = text => [...text].sort().join('')

export function buildTrace({ s1, s2 }) {
  const frames = []
  const memo = new Map()
  const memoEntries = () => [...memo].map(([key, value]) => ({ key, value }))
  // One reason per phase; only the letter-count check compares two values.
  const WHY = {
    check: 'Each pair of substrings is a separate question, so we ask it before doing any work.',
    memo: 'This pair was answered earlier, so the stored result is reused instead of recomputed.',
    base: 'Identical substrings need no rearranging, so they are trivially scrambles.',
    char_check: 'Scrambles only rearrange letters, so mismatched letter counts rule the pair out at once.',
    recurse: 'Each split point gives two halves that must match, either in order or swapped.',
    not_found: 'No split works, so this pair cannot be a scramble and the answer is stored.',
    done: 'The full strings have been decided, so we report the answer.',
  }
  const push = fields => frames.push({ branch: null, splitIndex: null, result: null, why: WHY[fields.phase] ?? null, compare: null, ...fields, memo: memoEntries(), memoSize: memo.size })

  function solve(a, b, depth) {
    const key = `${a}|${b}`
    push({ phase: 'check', activeLine: 1, a, b, depth, why: `"${a}" and "${b}" form a pair we have not answered in this run, so the question is asked before any split.`, message: `Can "${a}" become "${b}"?` })

    if (memo.has(key)) {
      const value = memo.get(key)
      push({ phase: 'memo', activeLine: 2, a, b, depth, result: value, why: `The pair "${a}" and "${b}" was already decided as ${value}, so that answer is reused.`, message: `Memo hit: "${a}" → "${b}" is already ${value}.` })
      return value
    }

    if (a === b) {
      memo.set(key, true)
      push({ phase: 'base', activeLine: 3, a, b, depth, result: true,
        why: `"${a}" and "${b}" are the same text, so no rearranging is needed and the pair is a scramble.`,
        compare: { left: { label: `"${a}"`, value: a }, right: { label: `"${b}"`, value: b }, op: '=', verdict: 'Identical, so true.' },
        message: `"${a}" equals "${b}", so true.` })
      return true
    }

    const sortedA = sortLetters(a)
    const sortedB = sortLetters(b)
    if (sortedA !== sortedB) {
      memo.set(key, false)
      push({ phase: 'char_check', activeLine: 4, a, b, depth, result: false,
        why: `Sorting "${a}" gives "${sortedA}" and sorting "${b}" gives "${sortedB}". Those letters differ, so "${b}" cannot be built from "${a}" by any split.`,
        compare: { left: { label: `Sorted "${a}"`, value: sortedA }, right: { label: `Sorted "${b}"`, value: sortedB }, op: '!=', verdict: 'Different letters, so no split can help.' },
        message: `Letters differ: sorted "${a}" is "${sortedA}", sorted "${b}" is "${sortedB}", so false.` })
      return false
    }

    const n = a.length
    for (let i = 1; i < n; i++) {
      push({ phase: 'recurse', activeLine: 5, a, b, depth, splitIndex: i,
        why: `Split "${a}" after ${i} letter${i === 1 ? '' : 's'} into "${a.slice(0, i)}" and "${a.slice(i)}". The scramble must have halves that match one of the two possible orders.`,
        message: `Try split ${i}: "${a.slice(0, i)} | ${a.slice(i)}".` })

      push({ phase: 'recurse', activeLine: 6, a, b, depth, splitIndex: i, branch: 'keep',
        why: `Keeping the order means "${a.slice(0, i)}" must match the first ${i} letters of "${b}", and "${a.slice(i)}" must match the rest.`,
        message: `Keep orientation: "${a.slice(0, i)}"→"${b.slice(0, i)}" and "${a.slice(i)}"→"${b.slice(i)}".` })
      if (solve(a.slice(0, i), b.slice(0, i), depth + 1) && solve(a.slice(i), b.slice(i), depth + 1)) {
        memo.set(key, true)
        push({ phase: 'recurse', activeLine: 6, a, b, depth, splitIndex: i, branch: 'keep', result: true,
          why: `Both kept halves matched at split ${i}, so "${b}" is a scramble of "${a}".`,
          message: `Keeping the orientation works at split ${i}, so true.` })
        return true
      }

      push({ phase: 'recurse', activeLine: 7, a, b, depth, splitIndex: i, branch: 'swap',
        why: `The kept order failed at split ${i}, so try the halves swapped: "${a.slice(0, i)}" against the last ${i} letters of "${b}".`,
        message: `Keep failed. Swap: "${a.slice(0, i)}"→"${b.slice(n - i)}" and "${a.slice(i)}"→"${b.slice(0, n - i)}".` })
      if (solve(a.slice(0, i), b.slice(n - i), depth + 1) && solve(a.slice(i), b.slice(0, n - i), depth + 1)) {
        memo.set(key, true)
        push({ phase: 'recurse', activeLine: 7, a, b, depth, splitIndex: i, branch: 'swap', result: true,
          why: `Both swapped halves matched at split ${i}, so "${b}" is a scramble of "${a}".`,
          message: `Swapping the halves works at split ${i}, so true.` })
        return true
      }
    }

    memo.set(key, false)
    push({ phase: 'not_found', activeLine: 8, a, b, depth, result: false, why: `Every split of "${a}" failed in both orders against "${b}", so this pair is stored as false.`, message: `No split and orientation works for "${a}"→"${b}", so false.` })
    return false
  }

  const result = solve(s1, s2, 0)
  push({ phase: 'done', activeLine: 9, a: s1, b: s2, depth: 0, result, why: `The whole pair "${s1}" and "${s2}" is decided: "${s2}" ${result ? 'is' : 'is not'} a scramble.`, message: `Done. "${s2}" ${result ? 'is' : 'is not'} a scramble of "${s1}".` })
  return { input: { s1, s2 }, result, frames }
}

export const code = [
  'FUNCTION isScramble(a, b)',
  '  IF (a, b) is in memo THEN RETURN the stored answer',
  '  IF a = b THEN RETURN true',
  '  IF sorted(a) ≠ sorted(b) THEN RETURN false',
  '  FOR i ← 1 TO length(a) − 1',
  '    IF isScramble(a[0:i], b[0:i]) AND isScramble(a[i:], b[i:]) THEN RETURN true',
  '    IF isScramble(a[0:i], b[n−i:]) AND isScramble(a[i:], b[0:n−i]) THEN RETURN true',
  '  store false in memo for (a, b); RETURN false',
  'RETURN isScramble(s1, s2)',
]

export const python = `def is_scramble(s1, s2):
    memo = {}
    def solve(a, b):
        if (a, b) in memo:
            return memo[(a, b)]
        if a == b:
            memo[(a, b)] = True
            return True
        if sorted(a) != sorted(b):
            memo[(a, b)] = False
            return False
        n = len(a)
        for i in range(1, n):
            if solve(a[:i], b[:i]) and solve(a[i:], b[i:]):
                memo[(a, b)] = True
                return True
            if solve(a[:i], b[n - i:]) and solve(a[i:], b[:n - i]):
                memo[(a, b)] = True
                return True
        memo[(a, b)] = False
        return False
    return solve(s1, s2)`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 3, 2: 4, 3: 6, 4: 9, 5: 13, 6: 14, 7: 17, 8: 20, 9: 22 }
