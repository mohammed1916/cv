// Longest Uncommon Subsequence I: two strings, answer is the longest string that is a subsequence of exactly one.
// Official constraints (verified locally): 1 <= a.length, b.length <= 100, lowercase English letters.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read both strings and their lengths.' },
  { id: 'compare', label: 'Compare', description: 'Check whether the two strings are identical as whole values.' },
  { id: 'equal', label: 'Identical', description: 'Identical strings share every subsequence, so no uncommon subsequence exists: answer -1.' },
  { id: 'differ', label: 'Different', description: 'Different strings: the longer string (either one on a length tie) cannot be a subsequence of the other, so its length is the answer.' },
]

export function parseInput(text) {
  let pair
  try {
    pair = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter two strings as a JSON array, for example ["river","rivet"].')
  }
  if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(item => typeof item === 'string')) {
    throw new Error('Enter exactly two strings as a JSON array.')
  }
  const [a, b] = pair
  for (const word of [a, b]) {
    if (word.length < 1 || word.length > 100) throw new Error('Each string must have between 1 and 100 letters.')
    if (!/^[a-z]+$/.test(word)) throw new Error('Each string must use only lowercase English letters.')
  }
  return { a, b }
}

export function buildTrace({ a, b }) {
  const frames = []
  const base = { a, b, lengthA: a.length, lengthB: b.length, why: '', compare: null }
  frames.push({ ...base, phase: 'init', activeLine: 1, equal: null, result: null,
    why: `We compare the two strings once and then stop. The first string has length ${a.length} and the second has length ${b.length}, so both lengths are known before any letter is checked.`,
    compare: { left: { label: 'Length of a', value: a.length }, right: { label: 'Length of b', value: b.length }, op: a.length === b.length ? '==' : a.length > b.length ? '>' : '<', verdict: a.length === b.length ? 'Equal lengths, so either string can be the longer one.' : `${a.length > b.length ? 'a' : 'b'} is longer.` },
    message: `Compare "${a}" (length ${a.length}) and "${b}" (length ${b.length}).` })
  const equal = a === b
  frames.push({ ...base, phase: 'compare', activeLine: 2, equal, result: null,
    why: equal ? `The two strings match letter for letter, so every subsequence of one is also a subsequence of the other.` : `The two strings differ at least once, so one of them is not a subsequence of the other.`,
    compare: { left: { label: 'a', value: a }, right: { label: 'b', value: b }, op: equal ? '==' : '!=', verdict: equal ? 'Identical, so no uncommon subsequence exists.' : 'Different, so the longer string is uncommon.' },
    message: equal ? 'The strings are identical.' : 'The strings differ.' })
  if (equal) {
    frames.push({ ...base, phase: 'equal', activeLine: 3, equal, result: -1,
      why: 'The check stops here because identical strings share every subsequence. No candidate is uncommon, so the answer is -1.',
      message: 'No uncommon subsequence: answer -1.' })
    return { input: { a, b }, result: -1, frames }
  }
  const result = Math.max(a.length, b.length)
  const longer = a.length >= b.length ? a : b
  frames.push({ ...base, phase: 'differ', activeLine: 4, equal, result,
    why: `The check stops here: "${longer}" is longer than or equal to the other string, so it cannot be a subsequence of it. It is uncommon, and its whole length ${result} is the best answer.`,
    message: `"${longer}" is uncommon: its length ${result} is the answer.`, longer })
  return { input: { a, b }, result, frames }
}

export const code = [
  'FUNCTION findLUSlength(a, b)',
  '  IF a equals b THEN',
  '    RETURN -1',
  '  RETURN max(length(a), length(b))',
]

export const python = `def find_lus_length(a, b):
    if a == b:
        return -1
    return max(len(a), len(b))`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4 }
