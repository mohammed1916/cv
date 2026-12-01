// Count the magazine letters, then spend one copy for each ransom-note letter.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty count table for the magazine.' },
  { id: 'count', label: 'Count magazine', description: 'Add one to the count of each magazine letter.' },
  { id: 'spend', label: 'Spend a letter', description: 'Each ransom-note letter takes one copy from the table.' },
  { id: 'missing', label: 'Short of a letter', description: 'The table has no copy left for this letter, so the answer is false.' },
  { id: 'complete', label: 'Complete', description: 'Return whether every ransom-note letter was covered.' },
]

// Input: line 1 is the ransom note, line 2 is the magazine (line 2 may be empty).
// Official constraints (verified against local reference): lowercase letters, length up to 10^5.
// Visual limit: each string is shown as tiles, so this module accepts at most 40 letters each.
// The empty-string presets are kept as labelled boundary cases outside the official 1..n range.
const VISUAL_LIMIT = 40

export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n')
  if (lines.slice(2).some(line => line.trim() !== '')) throw new Error('Use one line for ransomNote and one line for magazine.')
  const ransomNote = (lines[0] ?? '').trim()
  const magazine = (lines[1] ?? '').trim()
  if (!/^[a-z]*$/.test(ransomNote) || !/^[a-z]*$/.test(magazine)) throw new Error('Both strings must use lowercase letters a to z only.')
  if (ransomNote.length > VISUAL_LIMIT || magazine.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} letters per string.`)
  return { ransomNote, magazine }
}

export function buildTrace({ ransomNote, magazine }) {
  const frames = []
  const counts = {}
  const push = fields => frames.push({
    ransom: ransomNote, magazine, magIndex: -1, noteIndex: -1, letter: null,
    missing: false, result: null, counts: { ...counts }, why: '', compare: null, ...fields,
  })

  push({ phase: 'init', activeLine: 2,
    why: 'We do this step and repeat it until the note is fully checked or a letter runs out. First, we count every letter the magazine offers. Nothing is counted yet, so the table is empty.',
    message: 'Start with an empty count table.' })
  for (let i = 0; i < magazine.length; i++) {
    const letter = magazine[i]
    counts[letter] = (counts[letter] ?? 0) + 1
    push({ phase: 'count', activeLine: 3, magIndex: i, letter,
      why: `The magazine letter at index ${i} is '${letter}'. We add one to its count, so the table now shows ${counts[letter]} copies of '${letter}'.`,
      message: `magazine[${i}] = '${letter}': count is now ${counts[letter]}.` })
  }

  for (let j = 0; j < ransomNote.length; j++) {
    const letter = ransomNote[j]
    push({ phase: 'spend', activeLine: 4, noteIndex: j, letter,
      why: `Next, the note needs '${letter}' at index ${j}. We check whether the table still has a copy of it.`,
      compare: { left: { label: `Copies of '${letter}' left`, value: counts[letter] ?? 0 }, right: { label: 'Needed', value: 1 }, op: (counts[letter] ?? 0) > 0 ? '>=' : '<', verdict: (counts[letter] ?? 0) > 0 ? 'Enough copies, so spend one.' : 'Not enough copies, so the note cannot be built.' },
      message: `Next ransom letter '${letter}' at index ${j}.` })
    if (!(counts[letter] > 0)) {
      push({ phase: 'missing', activeLine: 5, noteIndex: j, letter, missing: true, result: false,
        why: `The table has no '${letter}' left, so the loop stops here at index ${j}. The note cannot be built from this magazine, so the answer is false.`,
        message: `No '${letter}' is left, so the note cannot be built.` })
      push({ phase: 'complete', activeLine: 5, noteIndex: j, letter, missing: true, result: false,
        why: 'The loop has exited early because a letter was missing. The answer is false, and no later letter is checked.',
        message: 'Return false.' })
      return { input: { ransomNote, magazine }, result: false, frames }
    }
    counts[letter] -= 1
    push({ phase: 'spend', activeLine: 6, noteIndex: j, letter,
      why: `We use one copy of '${letter}' for this note letter. The table now has ${counts[letter]} left, and the loop continues with the next note letter.`,
      message: `Use one '${letter}': ${counts[letter]} left.` })
  }

  push({ phase: 'complete', activeLine: 7, result: true,
    why: 'The loop stops here because every note letter found a copy in the table. The answer is true.',
    message: 'Every letter was covered: return true.' })
  return { input: { ransomNote, magazine }, result: true, frames }
}

export const code = [
  'FUNCTION canConstruct(ransomNote, magazine)',
  '  counts ← empty map',
  '  FOR EACH ch IN magazine: counts[ch] ← counts[ch] + 1',
  '  FOR EACH ch IN ransomNote',
  '    IF counts[ch] = 0 THEN RETURN false',
  '    counts[ch] ← counts[ch] − 1',
  '  RETURN true',
]

export const python = `def can_construct(ransom_note, magazine):
    counts = {}
    for ch in magazine:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in ransom_note:
        if counts.get(ch, 0) == 0:
            return False
        counts[ch] -= 1
    return True`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 9 }
