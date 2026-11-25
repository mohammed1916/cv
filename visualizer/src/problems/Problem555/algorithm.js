// Each string may be used forwards or reversed. The strings form a loop; cutting the loop at
// one place gives a string. The largest such string cuts inside one string (in one chosen
// orientation) and uses every other string in its better orientation, max(s, reverse(s)).
//
// UNVERIFIED: the official statement for this problem is not in local-reference (paid-only,
// status missing-statement). The rules above are the authored interpretation of that problem.
// The walkthrough limits (5 strings, 8 letters each) are visual limits only.

export const phases = [
  { id: 'parse', label: 'Prepare', description: 'Start with an empty best string, and for the chosen string prepare the loop of the other strings.' },
  { id: 'split', label: 'Choose string', description: 'Pick the string the cut lies inside, in either orientation.' },
  { id: 'rotate', label: 'Cut', description: 'Cut the loop at position k: the suffix of the chosen string, then the rest, then the prefix.' },
  { id: 'compare', label: 'Compare', description: 'Compare the candidate with the best string so far.' },
  { id: 'track_max', label: 'Keep larger', description: 'The candidate is larger, so it becomes the best string.' },
  { id: 'done', label: 'Complete', description: 'Return the largest candidate.' },
]

// Shape check only. Official constraints are unverified here, see the note above.
export function parseInput(text) {
  let strs
  try {
    strs = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of lowercase strings, for example ["ab","c"].')
  }
  if (!Array.isArray(strs) || strs.length === 0) throw new Error('Input must be a non-empty array of strings.')
  if (!strs.every(s => typeof s === 'string' && /^[a-z]+$/.test(s))) throw new Error('Every item must be a non-empty string of lowercase letters.')
  if (strs.length > 5) throw new Error('Visual limit: the walkthrough shows up to 5 strings.')
  if (strs.some(s => s.length > 8)) throw new Error('Visual limit: each string is shown with at most 8 letters.')
  return strs
}

const better = s => (s > [...s].reverse().join('') ? s : [...s].reverse().join(''))

export function buildTrace(strs) {
  const frames = []
  let best = ''
  const push = fields => frames.push({ n: strs.length, strs: [...strs], best, i: null, t: null, k: null, rest: null, cand: null, ...fields })

  push({ phase: 'parse', activeLine: 2, message: 'Start with an empty best string.' })

  strs.forEach((word, i) => {
    const after = [...strs.slice(i + 1), ...strs.slice(0, i)]
    for (const t of [word, [...word].reverse().join('')]) {
      const orientation = t === word ? 'forward' : 'reversed'
      push({ phase: 'split', activeLine: 4, i, t, rest: null,
        message: `Cut inside "${word}" in its ${orientation} orientation "${t}".` })
      const rest = after.map(better).join('')
      push({ phase: 'parse', activeLine: 5, i, t, rest,
        message: `Other strings in loop order, each in its better orientation: "${rest}".` })
      for (let k = 0; k <= t.length; k++) {
        const cand = t.slice(k) + rest + t.slice(0, k)
        push({ phase: 'rotate', activeLine: 7, i, t, k, rest, cand,
          message: `Cut after ${k} letter(s): "${t.slice(k)}" + "${rest}" + "${t.slice(0, k)}" = "${cand}".` })
        push({ phase: 'compare', activeLine: 8, i, t, k, rest, cand,
          message: cand > best ? `"${cand}" is larger than "${best}".` : `"${cand}" is not larger than "${best}".` })
        if (cand > best) {
          best = cand
          push({ phase: 'track_max', activeLine: 9, i, t, k, rest, cand,
            message: `New best: "${best}".` })
        }
      }
    }
  })

  push({ phase: 'done', activeLine: 10, best, result: best, message: `Done. Largest string: "${best}".` })
  return { input: strs, result: best, frames }
}

export const code = [
  'FUNCTION largestLoopCut(strs)',
  '  best ← ""',
  '  FOR i ← 0 TO length(strs) − 1',
  '    FOR EACH t IN {strs[i], reverse(strs[i])}',
  '      rest ← concatenation of max(x, reverse(x)) for x after i in loop order',
  '      FOR k ← 0 TO length(t)',
  '        cand ← t[k..] + rest + t[..k)',
  '        IF cand > best THEN',
  '          best ← cand',
  '  RETURN best',
]

export const python = `def largestLoopCut(strs):
    best = ""
    n = len(strs)
    for i in range(n):
        for t in (strs[i], strs[i][::-1]):
            rest = "".join(max(x, x[::-1]) for x in strs[i + 1:] + strs[:i])
            for k in range(len(t) + 1):
                cand = t[k:] + rest + t[:k]
                if cand > best:
                    best = cand
    return best`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11 }
