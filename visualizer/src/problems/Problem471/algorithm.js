// Memoised recursion over substrings s[i..j). Each substring keeps its shortest encoding,
// built from splits into two halves and from repeated blocks written as k[block].

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty memo and solve the whole string.' },
  { id: 'base', label: 'Short piece', description: 'Substrings of four letters or fewer stay as they are, because a k[...] form cannot be shorter.' },
  { id: 'memo', label: 'Memo hit', description: 'This substring was solved before, so its stored encoding is reused.' },
  { id: 'start', label: 'Solve piece', description: 'Start with the unchanged text as the best encoding for this substring.' },
  { id: 'split', label: 'Try split', description: 'Encode the two halves separately and keep the concatenation if it is shorter.' },
  { id: 'repeat', label: 'Try repeat', description: 'If the substring is a whole number of copies of a shorter block, try k[encoded block].' },
  { id: 'store', label: 'Store best', description: 'Save the shortest encoding for this substring in the memo.' },
  { id: 'done', label: 'Complete', description: 'Return the encoding of the whole string.' },
]

// Visual limit only: the solver itself is not capped at this length.
export const VISUAL_MAX_LENGTH = 16

export function parseInput(text) {
  let s
  try {
    s = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON string in double quotes, for example "aabaab".')
  }
  if (typeof s !== 'string' || s.length === 0) throw new Error('Enter a non-empty JSON string.')
  if (!/^[a-z]+$/.test(s)) throw new Error('Use lowercase English letters only.')
  if (s.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: at most ${VISUAL_MAX_LENGTH} letters are drawn.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const memo = new Map()
  const memoEntries = () => [...memo].map(([key, text]) => {
    const [i, j] = key.split(',').map(Number)
    return { i, j, text }
  })
  const push = fields => frames.push({ i: 0, j: s.length, k: null, best: null, candidate: null, kept: false, memo: memoEntries(), ...fields })

  function solve(i, j) {
    const piece = s.slice(i, j)
    const length = j - i
    if (length <= 4) {
      push({ phase: 'base', i, j, best: piece, candidate: piece, activeLine: 4,
        why: `"${piece}" is only ${length} letters. A k[...] form needs at least one repeat plus brackets, so it cannot be shorter. The piece stays as it is.`,
        compare: null,
        message: `"${piece}" has ${length} letters, so no k[...] form can be shorter. Keep it.` })
      return piece
    }
    const key = `${i},${j}`
    if (memo.has(key)) {
      const text = memo.get(key)
      push({ phase: 'memo', i, j, best: text, candidate: text, activeLine: 5,
        why: `We already solved s[${i}..${j}) = "${piece}". Reusing the stored "${text}" avoids solving it again.`,
        compare: null, message: `Memo hit for "${piece}": reuse "${text}".` })
      return text
    }
    let best = piece
    push({ phase: 'start', i, j, best, activeLine: 6,
      why: `Start with the unchanged "${piece}" as the best so far. Every split and repeat below has to beat its ${length} letters.`,
      compare: null, message: `Solve "${piece}" and start with the unchanged text.` })
    for (let k = i + 1; k < j; k++) {
      const left = solve(i, k)
      const right = solve(k, j)
      const candidate = left + right
      const kept = candidate.length < best.length
      push({ phase: 'split', i, j, k, best, candidate, kept, activeLine: 8,
        why: `Cut s[${i}..${j}) at ${k}. The two solved halves join into a ${candidate.length}-letter string, which we keep only if it beats the current best.`,
        compare: { left: { label: 'Split length', value: candidate.length }, right: { label: 'Best length', value: best.length }, op: kept ? '<' : '>=', verdict: kept ? 'Shorter, so the split becomes the best.' : 'Not shorter, so the best stays.' },
        message: `Split at ${k}: "${left}" + "${right}" = "${candidate}" (${candidate.length} letters) ${kept ? 'is shorter, keep it.' : 'is not shorter.'}` })
      if (kept) best = candidate
    }
    for (let p = 1; p < length; p++) {
      if (length % p !== 0) continue
      const block = s.slice(i, i + p)
      if (block.repeat(length / p) !== piece) {
        push({ phase: 'repeat', i, j, k: p, best, candidate: null, kept: false, activeLine: 10,
          why: `Period ${p} would need "${block}" to repeat ${length / p} times, but the piece is not made of that block. This period is skipped.`,
          compare: null,
          message: `Period ${p} ("${block}") does not fill "${piece}".` })
        continue
      }
      const inner = solve(i, i + p)
      const candidate = `${length / p}[${inner}]`
      const kept = candidate.length < best.length
      push({ phase: 'repeat', i, j, k: p, best, candidate, kept, activeLine: 11,
        why: `The piece is "${block}" repeated ${length / p} times. Writing it as ${length / p}[${inner}] gives ${candidate.length} letters, compared with the current best.`,
        compare: { left: { label: 'Repeat length', value: candidate.length }, right: { label: 'Best length', value: best.length }, op: kept ? '<' : '>=', verdict: kept ? 'Shorter, so the repeat becomes the best.' : 'Not shorter, so the best stays.' },
        message: `Period ${p} repeats ${length / p} times: "${candidate}" ${kept ? 'is shorter, keep it.' : 'is not shorter.'}` })
      if (kept) best = candidate
    }
    memo.set(key, best)
    push({ phase: 'store', i, j, best, candidate: best, activeLine: 12,
      why: `Every split and repeat for s[${i}..${j}) has been checked. "${best}" is the shortest, so it is saved for later reuse.`,
      compare: null, message: `Store "${best}" for s[${i}..${j}).` })
    return best
  }

  push({ phase: 'init', i: 0, j: s.length, activeLine: 2,
    why: `We solve each substring and repeat that until the whole string "${s}" has a stored best encoding. Each substring is either kept, split in two, or written as k[block].`,
    compare: null, message: `Encode "${s}" with an empty memo.` })
  const result = solve(0, s.length)
  push({ phase: 'done', i: 0, j: s.length, best: result, candidate: result, activeLine: 14,
    why: `The loop stops here because the whole string s[0..${s.length}) is solved and stored. The encoding "${result}" has ${result.length} letters, so it is returned.`,
    compare: null, message: `Done: "${result}" (${result.length} letters).` })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION encode(s)',
  '  memo ← empty map',
  '  FUNCTION solve(i, j): shortest encoding of s[i..j)',
  '    IF j - i ≤ 4 THEN RETURN s[i..j) unchanged',
  '    IF (i, j) IS IN memo THEN RETURN memo[(i, j)]',
  '    best ← s[i..j)',
  '    FOR EACH split point k FROM i+1 TO j-1',
  '      candidate ← solve(i, k) + solve(k, j); keep it if shorter than best',
  '    length ← j - i; FOR EACH period p FROM 1 TO length-1',
  '      IF p divides length AND block s[i..i+p) repeated length/p times equals s[i..j)',
  '        candidate ← (length/p) + "[" + solve(i, i+p) + "]"; keep it if shorter than best',
  '    memo[(i, j)] ← best',
  '    RETURN best',
  '  RETURN solve(0, length(s))',
]

export const python = `def encode(s):
    memo = {}
    def solve(i, j):
        if j - i <= 4:
            return s[i:j]
        if (i, j) in memo:
            return memo[(i, j)]
        best = s[i:j]
        for k in range(i + 1, j):
            candidate = solve(i, k) + solve(k, j)
            if len(candidate) < len(best):
                best = candidate
        length = j - i
        for p in range(1, length):
            if length % p == 0 and s[i:i + p] * (length // p) == s[i:j]:
                candidate = str(length // p) + '[' + solve(i, i + p) + ']'
                if len(candidate) < len(best):
                    best = candidate
        memo[(i, j)] = best
        return best
    return solve(0, len(s))`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8, 7: 9, 8: 10, 9: 13, 10: 15, 11: 16, 12: 19, 13: 20, 14: 21 }
