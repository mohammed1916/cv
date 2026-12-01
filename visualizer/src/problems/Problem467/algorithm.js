// Unique Substrings in Wraparound String: keep, for each letter, the longest run of consecutive
// letters (wrapping z to a) that ends with that letter. Their sum counts the distinct substrings.
// Input text: the string s. Official constraints (checked against local-reference raw text):
// 1 <= s.length <= 10^5 and lowercase English letters only.

// Visual limit: frames are emitted for the first VISUAL_CHARS characters. The solver scans the whole string.
export const VISUAL_CHARS = 120

export const phases = [
  { id: 'init', label: 'Start', description: 'Create 26 best-run slots, one per letter, all zero.' },
  { id: 'scan', label: 'Read letter', description: 'Read the next letter and compare it with the letter before it.' },
  { id: 'extend', label: 'Extend run', description: 'The letter follows the previous one in the wrap order, so the current run grows by one.' },
  { id: 'restart', label: 'Restart run', description: 'The letter does not follow the previous one, so a new run of length one starts here.' },
  { id: 'record', label: 'Record best', description: 'Keep the longer of the stored best run and the current run for this letter.' },
  { id: 'done', label: 'Complete', description: 'Add the 26 best runs: that sum is the count of unique substrings.' },
]

export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^[a-z]{1,100000}$/.test(s)) throw new Error('Enter 1 to 100000 lowercase English letters.')
  return s
}

const letterIndex = ch => ch.charCodeAt(0) - 97

export function buildTrace(s) {
  const frames = []
  const best = new Array(26).fill(0)
  const snapshot = fields => ({ ...fields, s, best: [...best] })
  frames.push(snapshot({ phase: 'init', activeLine: 2, i: -1, run: 0, consecutive: null, letter: null,
    why: `We do this step and repeat it until every letter of s has been read. Here the 26 best-run slots are all zero, because no run has been seen yet.`,
    compare: null,
    message: 'Create 26 best-run slots, all zero.' }))

  let run = 0
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    const show = i < VISUAL_CHARS
    const follows = i > 0 && (s.charCodeAt(i) - s.charCodeAt(i - 1) + 26) % 26 === 1
    if (show) frames.push(snapshot({ phase: 'scan', activeLine: 4, i, run, consecutive: null, letter: ch,
      why: `Read index ${i}. The letter is '${ch}', and the loop will decide whether it extends the run before it.`,
      compare: null,
      message: `Read s[${i}] = '${ch}'.` }))
    if (follows) run += 1
    else run = 1
    if (show) frames.push(snapshot({ phase: follows ? 'extend' : 'restart', activeLine: 5, i, run, consecutive: follows,
      letter: ch,
      why: i === 0 ? 'The first letter has no predecessor, so its run starts at length 1.'
        : `Compare '${s[i - 1]}' with '${ch}': ${follows ? 'it is the next letter in the wrap order, so the run continues' : 'it is not the next letter, so a new run starts'}.`,
      compare: i === 0 ? null : { left: { label: 'Previous letter', value: s[i - 1] }, right: { label: 'Current letter', value: ch }, op: follows ? '=' : '≠', verdict: follows ? 'The wrap order continues, so the run grows.' : 'The wrap order breaks, so the run restarts at 1.' },
      message: i === 0 ? `The first letter starts a run of 1.`
        : follows ? `'${s[i - 1]}' then '${ch}' follows the wrap order, so the run grows to ${run}.`
          : `'${s[i - 1]}' then '${ch}' breaks the run, so it restarts at 1.` }))
    best[letterIndex(ch)] = Math.max(best[letterIndex(ch)], run)
    if (show) frames.push(snapshot({ phase: 'record', activeLine: 6, i, run, consecutive: follows, letter: ch,
      why: `The run ending at '${ch}' has length ${run}. The slot for '${ch}' keeps the longer of its old best and this run.`,
      compare: { left: { label: 'Current run', value: run }, right: { label: `Best for '${ch}'`, value: best[letterIndex(ch)] }, op: run === best[letterIndex(ch)] ? '=' : '<', verdict: run === best[letterIndex(ch)] ? 'It is the new best for this letter.' : 'Shorter than the stored best, so the best stays.' },
      message: `Best run for '${ch}' is now ${best[letterIndex(ch)]}.` }))
  }

  const result = best.reduce((sum, value) => sum + value, 0)
  const note = s.length > VISUAL_CHARS ? ` (visual limit: frames show the first ${VISUAL_CHARS} of ${s.length} letters)` : ''
  frames.push(snapshot({ phase: 'done', activeLine: 7, i: s.length, run, consecutive: null, letter: null, result,
    why: `The loop stops here because every index from 0 to ${s.length - 1} has been read. Each letter's best run is final, so their sum is ${result}.`,
    compare: null,
    message: `Sum of best runs = ${result} unique substrings.${note}` }))
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION uniqueSubstrings(s)',
  '  best ← 26 zeros',
  '  run ← 0',
  '  FOR i FROM 0 TO length(s) - 1',
  '    IF i > 0 AND s[i] follows s[i-1] in wrap order THEN run ← run + 1 ELSE run ← 1',
  '    best[s[i]] ← max(best[s[i]], run)',
  '  RETURN sum(best)',
]

export const python = `def unique_substrings(s):
    best = [0] * 26
    run = 0
    for i, ch in enumerate(s):
        if i > 0 and (ord(ch) - ord(s[i - 1])) % 26 == 1:
            run += 1
        else:
            run = 1
        idx = ord(ch) - ord('a')
        best[idx] = max(best[idx], run)
    return sum(best)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 10, 7: 11 }
