// Shortest Palindrome via the KMP failure function over s + "#" + reverse(s).
// The "#" separator is safe because s is restricted to lowercase letters.
// Visual limit (not an algorithm limit): the trace is kept to 24 characters for readability.
export const VISUAL_LIMIT = 24

export const phases = [
  { id: 'init', label: 'Prepare', description: 'Build combined = s + "#" + reverse(s) and a zero failure table.' },
  { id: 'scan', label: 'Scan position', description: 'Move i to the next character of combined.' },
  { id: 'fallback', label: 'Fall back', description: 'A mismatch shrinks the current border k to fail[k - 1].' },
  { id: 'match', label: 'Extend match', description: 'combined[i] equals combined[k], so the border grows by one.' },
  { id: 'mismatch', label: 'No match', description: 'No border can be extended, so k stays 0.' },
  { id: 'store', label: 'Store fail value', description: 'fail[i] records the longest border ending at i.' },
  { id: 'done', label: 'Build answer', description: 'k is the longest palindromic prefix of s; prepend reverse of the rest.' },
]

// Official constraints: 0 <= s.length <= 5 * 10^4 and s uses lowercase English letters only.
export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^[a-z]*$/.test(s)) throw new Error('s must use only lowercase English letters.')
  if (s.length > 50000) throw new Error('The problem allows at most 50,000 characters.')
  if (s.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_LIMIT} characters for a readable trace. The algorithm itself has no such limit.`)
  }
  return s
}

export function buildTrace(s) {
  const reversed = [...s].reverse().join('')
  const combined = `${s}#${reversed}`
  const n = combined.length
  const fail = new Array(n).fill(0)
  const frames = []
  const push = fields => frames.push({ s, reversed, combined, sepIndex: s.length, fail: [...fail], ...fields })

  push({ phase: 'init', i: -1, k: 0, activeLine: 2, message: `combined = s + "#" + reverse(s) = "${combined}".` })
  push({ phase: 'init', i: -1, k: 0, activeLine: 3, message: 'The failure table starts as zeros and k = 0.' })

  let k = 0
  for (let i = 1; i < n; i++) {
    push({ phase: 'scan', i, k, activeLine: 4, message: `Scan i = ${i} ('${combined[i]}') with k = ${k}.` })
    while (k > 0 && combined[i] !== combined[k]) {
      const previous = k
      k = fail[k - 1]
      push({ phase: 'fallback', i, k, activeLine: 6,
        message: `'${combined[i]}' ≠ '${combined[previous]}', so fall back from k = ${previous} to k = ${k}.` })
    }
    if (combined[i] === combined[k]) {
      k += 1
      push({ phase: 'match', i, k, activeLine: 7, message: `'${combined[i]}' matches combined[${k - 1}], so k = ${k}.` })
    } else {
      push({ phase: 'mismatch', i, k, activeLine: 7, message: `'${combined[i]}' does not match combined[${k}] and k is 0, so k stays 0.` })
    }
    fail[i] = k
    push({ phase: 'store', i, k, activeLine: 8, message: `fail[${i}] = ${k}.` })
  }

  const prefixLen = k
  const result = s.slice(prefixLen).split('').reverse().join('') + s
  push({ phase: 'done', i: n - 1, k, prefixLen, result, activeLine: 9,
    message: `Longest palindromic prefix of s has length ${prefixLen}.` })
  push({ phase: 'done', i: n - 1, k, prefixLen, result, activeLine: 10,
    message: `Prepend reverse("${s.slice(prefixLen)}") to get "${result}".` })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION shortestPalindrome(s)',
  '  combined ← s + "#" + reverse(s)',
  '  fail ← zeros of length(combined); k ← 0',
  '  FOR i FROM 1 TO length(combined) − 1',
  '    WHILE k > 0 AND combined[i] ≠ combined[k]',
  '      k ← fail[k − 1]',
  '    IF combined[i] = combined[k] THEN k ← k + 1',
  '    fail[i] ← k',
  '  prefixLen ← k',
  '  RETURN reverse(s[prefixLen..]) + s',
]

export const python = `def shortest_palindrome(s):
    combined = s + "#" + s[::-1]
    n = len(combined)
    fail = [0] * n
    k = 0
    for i in range(1, n):
        while k > 0 and combined[i] != combined[k]:
            k = fail[k - 1]
        if combined[i] == combined[k]:
            k += 1
        fail[i] = k
    return s[k:][::-1] + s`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 11, 9: 12, 10: 12 }
