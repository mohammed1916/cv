// Longest Uncommon Subsequence II: longest string that is a subsequence of exactly one entry of strs.
// Answer is the length of the best candidate, or -1. Key fact: a whole entry of strs is always a
// candidate whenever any uncommon subsequence exists, so the solver only tests entries.
// Official constraints (verified locally): 2 <= strs.length <= 50, 1 <= strs[i].length <= 10, lowercase letters.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the list of strings.' },
  { id: 'sort', label: 'Sort', description: 'Order the entries longest first so the first survivor is the longest.' },
  { id: 'candidate', label: 'Candidate', description: 'Take the next entry as a candidate uncommon subsequence.' },
  { id: 'scan', label: 'Compare', description: 'Test whether the candidate is a subsequence of another entry.' },
  { id: 'blocked', label: 'Blocked', description: 'The candidate is a subsequence of another entry, so it is not uncommon. Try the next one.' },
  { id: 'found', label: 'Found', description: 'No other entry contains the candidate, so its length is the longest uncommon length.' },
  { id: 'none', label: 'None', description: 'Every entry is contained in another entry, so the answer is -1.' },
]

export function parseInput(text) {
  let strs
  try {
    strs = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the strings as a JSON array, for example ["red","rod","blue"].')
  }
  if (!Array.isArray(strs) || !strs.every(item => typeof item === 'string')) {
    throw new Error('strs must be an array of strings.')
  }
  if (strs.length < 2 || strs.length > 50) throw new Error('strs must have between 2 and 50 entries.')
  for (const word of strs) {
    if (word.length < 1 || word.length > 10) throw new Error('Each string must have between 1 and 10 letters.')
    if (!/^[a-z]+$/.test(word)) throw new Error('Each string must use only lowercase English letters.')
  }
  return strs
}

function isSubsequence(word, text) {
  let next = 0
  for (let index = 0; index < text.length && next < word.length; index++) {
    if (text[index] === word[next]) next++
  }
  return next === word.length
}

export function buildTrace(strs) {
  const frames = []
  const ordered = [...strs].sort((x, y) => y.length - x.length)
  const snapshot = list => [...list]
  frames.push({ phase: 'init', activeLine: 1, strs: snapshot(strs), ordered: [], candidate: -1, compare: -1,
    result: null, word: '', message: `Start with ${strs.length} strings.` })
  frames.push({ phase: 'sort', activeLine: 2, strs: snapshot(strs), ordered: snapshot(ordered), candidate: -1, compare: -1,
    result: null, word: '', message: 'Sorted longest first.' })

  for (let i = 0; i < ordered.length; i++) {
    const candidate = ordered[i]
    frames.push({ phase: 'candidate', activeLine: 3, strs: snapshot(strs), ordered: snapshot(ordered), candidate: i, compare: -1,
      result: null, word: candidate, message: `Candidate "${candidate}" (index ${i} in sorted order).` })
    let blockedBy = -1
    for (let j = 0; j < ordered.length; j++) {
      if (j === i) continue
      const contained = isSubsequence(candidate, ordered[j])
      frames.push({ phase: 'scan', activeLine: 4, strs: snapshot(strs), ordered: snapshot(ordered), candidate: i, compare: j,
        result: null, word: candidate, contained, message: contained
          ? `"${candidate}" is a subsequence of "${ordered[j]}".`
          : `"${candidate}" is not a subsequence of "${ordered[j]}".` })
      if (contained) {
        blockedBy = j
        break
      }
    }
    if (blockedBy >= 0) {
      frames.push({ phase: 'blocked', activeLine: 4, strs: snapshot(strs), ordered: snapshot(ordered), candidate: i, compare: blockedBy,
        result: null, word: candidate, message: `Blocked: "${candidate}" appears inside "${ordered[blockedBy]}".` })
      continue
    }
    frames.push({ phase: 'found', activeLine: 5, strs: snapshot(strs), ordered: snapshot(ordered), candidate: i, compare: -1,
      result: candidate.length, word: candidate, message: `Found "${candidate}": answer ${candidate.length}.` })
    return { input: strs, result: candidate.length, frames }
  }

  frames.push({ phase: 'none', activeLine: 6, strs: snapshot(strs), ordered: snapshot(ordered), candidate: -1, compare: -1,
    result: -1, word: '', message: 'No uncommon subsequence: answer -1.' })
  return { input: strs, result: -1, frames }
}

export const code = [
  'FUNCTION findLUSlength(strs)',
  '  ordered ← strs sorted by length, longest first',
  '  FOR EACH candidate IN ordered (index i)',
  '    IF candidate is a subsequence of another entry (index j ≠ i) THEN CONTINUE',
  '    RETURN length(candidate)',
  '  RETURN -1',
]

export const python = `def find_lus_length(strs):
    def is_subsequence(word, text):
        it = iter(text)
        return all(ch in it for ch in word)
    ordered = sorted(strs, key=len, reverse=True)
    for i, candidate in enumerate(ordered):
        if any(is_subsequence(candidate, other) for j, other in enumerate(ordered) if j != i):
            continue
        return len(candidate)
    return -1`

// Pseudocode line -> Python line (line 4 covers the whole subsequence test and continue).
export const pythonLineMap = { 1: 1, 2: 5, 3: 6, 4: 7, 5: 9, 6: 10 }
