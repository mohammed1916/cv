// Count segments by marking each run of non-space characters at its first character.
// A segment starts where a non-space character has a space (or the string start) before it.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with count 0. A segment is a maximal run of non-space characters.' },
  { id: 'space', label: 'Space', description: 'A space is never a segment start; skip it.' },
  { id: 'inside', label: 'Inside segment', description: 'This character continues a run that already started, so the count stays the same.' },
  { id: 'segment', label: 'New segment', description: 'This character has a space (or the string start) on its left, so it starts a new segment.' },
  { id: 'done', label: 'Complete', description: 'Every character has been checked; the count is the number of segments.' },
]

// Official constraints (local statement cache, verified): length 0 to 300; letters, digits,
// the symbols !@#$%^&*()_+-=',.: and the plain space character only.
const ALLOWED = /^[A-Za-z0-9!@#$%^&*()_+\-=',.: ]*$/
const MAX_LENGTH = 300

// The text is used as given: leading, trailing and repeated spaces are significant input.
export function parseInput(text) {
  const s = String(text ?? '')
  if (s.length > MAX_LENGTH) throw new Error(`The string may have at most ${MAX_LENGTH} characters.`)
  if (!ALLOWED.test(s)) throw new Error('Use letters, digits, the symbols !@#$%^&*()_+-=\',.: and plain spaces only.')
  return s
}

export function buildTrace(s) {
  const frames = []
  const marks = new Array(s.length).fill(null) // 'space' | 'start' | 'inside'
  const starts = []
  let count = 0
  // Each frame copies the marks and start list, so earlier frames never show later marks.
  const snap = (phase, activeLine, message, pointer = null) => frames.push({
    phase,
    activeLine,
    message,
    pointer,
    count,
    marks: [...marks],
    starts: [...starts],
  })

  snap('init', 2, `s = "${s}" (length ${s.length}). Count = 0.`)
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch === ' ') {
      marks[i] = 'space'
      snap('space', 4, `i=${i}: a space, which never starts a segment.`, i)
    } else if (i === 0 || s[i - 1] === ' ') {
      count++
      marks[i] = 'start'
      starts.push(i)
      snap('segment', 5, `i=${i}: '${ch}' has a space or the string start on its left, so segment #${count} starts here.`, i)
    } else {
      marks[i] = 'inside'
      snap('inside', 4, `i=${i}: '${ch}' continues the segment that started earlier.`, i)
    }
  }
  const words = s.split(' ').filter(word => word.length > 0)
  snap('done', 6, `Result: ${count} segment${count === 1 ? '' : 's'}.`)
  return { input: s, result: count, words, frames }
}

export const code = [
  'FUNCTION countSegments(s)',
  '  count ← 0',
  '  FOR EACH index i and character ch in s:',
  '    IF ch is not a space AND (i = 0 OR s[i − 1] is a space):',
  '      count ← count + 1',
  '  RETURN count',
]

export const python = `def count_segments(s):
    count = 0
    for i, ch in enumerate(s):
        if ch != ' ' and (i == 0 or s[i - 1] == ' '):
            count += 1
    return count`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = {
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
}
