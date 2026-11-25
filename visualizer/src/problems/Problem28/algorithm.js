// Find the first occurrence of needle in haystack by testing each start index in order.
// The visual compares one character at a time; the pseudocode line 5 is that window test.

export const phases = [
  { id: 'init', label: 'Start', description: 'Measure the haystack (n) and the needle (m).' },
  { id: 'scan', label: 'Next window', description: 'Try the window that starts at index i. Windows run from 0 to n − m.' },
  { id: 'compare', label: 'Compare character', description: 'The characters at this offset match. Keep comparing the window.' },
  { id: 'mismatch', label: 'Mismatch', description: 'This window fails at the current offset, so move on to the next start index.' },
  { id: 'match', label: 'Full match', description: 'Every needle character matched inside this window, so this start index is the answer.' },
  { id: 'done', label: 'Return', description: 'Return the first matching start index, or -1 when no window matches.' },
]

// Official constraints: 1 <= length of each string <= 10^4, lowercase English letters only.
// An empty needle is accepted as an extra boundary case that returns 0.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an object such as {"haystack":"sadbutsad","needle":"sad"}.')
  }
  const { haystack, needle } = parsed ?? {}
  if (typeof haystack !== 'string' || typeof needle !== 'string') throw new Error('"haystack" and "needle" must be strings.')
  if (!/^[a-z]*$/.test(haystack) || !/^[a-z]*$/.test(needle)) throw new Error('Use only lowercase English letters.')
  if (haystack.length > 10000 || needle.length > 10000) throw new Error('Each string may be at most 10000 characters.')
  return { haystack, needle }
}

export function buildTrace({ haystack, needle }) {
  const n = haystack.length
  const m = needle.length
  const frames = []
  const snap = fields => frames.push({ i: null, j: null, matched: 0, result: null, ...fields })

  if (m === 0) {
    snap({ phase: 'done', activeLine: 2, result: 0, message: 'Empty needle: return 0.' })
    return { input: { haystack, needle }, result: 0, frames }
  }

  snap({ phase: 'init', activeLine: 3, message: `n = ${n}, m = ${m}. Windows start at 0 through ${n - m}.` })
  let answer = -1
  for (let i = 0; i <= n - m; i++) {
    snap({ phase: 'scan', activeLine: 4, i, message: `Window at ${i}: haystack[${i}..${i + m - 1}].` })
    let j = 0
    for (; j < m; j++) {
      const same = haystack[i + j] === needle[j]
      if (same) {
        snap({ phase: 'compare', activeLine: 5, i, j, matched: j,
          message: `haystack[${i + j}] = '${haystack[i + j]}' matches needle[${j}].` })
      } else {
        snap({ phase: 'mismatch', activeLine: 5, i, j, matched: j,
          message: `haystack[${i + j}] = '${haystack[i + j]}' differs from needle[${j}] = '${needle[j]}'. Next window.` })
        break
      }
    }
    if (j === m) {
      answer = i
      snap({ phase: 'match', activeLine: 5, i, j: null, matched: m, message: `All ${m} characters match at ${i}.` })
      snap({ phase: 'done', activeLine: 5, i, j: null, matched: m, result: answer, message: `Return ${answer}, the first match.` })
      return { input: { haystack, needle }, result: answer, frames }
    }
  }
  snap({ phase: 'done', activeLine: 6, result: -1, message: 'No window matched, so return -1.' })
  return { input: { haystack, needle }, result: answer, frames }
}

export const code = [
  'FUNCTION strStr(haystack, needle)',
  '  IF needle is empty THEN RETURN 0',
  '  n ← length(haystack) ; m ← length(needle)',
  '  FOR i FROM 0 TO n − m',
  '    IF haystack[i .. i + m − 1] = needle THEN RETURN i',
  '  RETURN −1',
]

export const python = `def str_str(haystack, needle):
    if not needle:
        return 0
    n, m = len(haystack), len(needle)
    for i in range(n - m + 1):
        if haystack[i:i + m] == needle:
            return i
    return -1`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8 }
