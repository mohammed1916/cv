// License key formatting (Problem 482). Remove every dash, uppercase the rest, then group
// from the right: each group holds k characters, and only the leftmost group may be shorter.
// Input format for this visual: the key on line 1, the group size k on line 2.
// Numeric bounds are not verified against a cached statement (no local raw copy exists),
// so this module enforces only the structure and k >= 1.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty cleaned list.' },
  { id: 'skip', label: 'Skip dash', description: 'A dash is removed and never reaches the output.' },
  { id: 'keep', label: 'Keep character', description: 'Append the uppercased character to the cleaned list.' },
  { id: 'check', label: 'Check empty', description: 'If nothing remains, the answer is the empty string.' },
  { id: 'groups', label: 'Set boundary', description: 'The right boundary starts at the end of the cleaned list.' },
  { id: 'loop', label: 'Next group', description: 'While characters remain left of the boundary, form another group.' },
  { id: 'window', label: 'Window', description: 'The group covers up to k characters ending at the boundary.' },
  { id: 'prepend', label: 'Prepend group', description: 'Put the group at the front, because groups are built right to left.' },
  { id: 'advance', label: 'Move boundary', description: 'The next group ends where this group began.' },
  { id: 'done', label: 'Join', description: 'Join the groups with dashes.' },
]

export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n')
  if (lines.length < 2) throw new Error('Enter the key on line 1 and the group size k on line 2.')
  if (lines.slice(2).some(line => line.trim() !== '')) throw new Error('Use exactly two lines: the key, then k.')
  const s = lines[0].trim()
  const kText = lines[1].trim()
  if (!/^[A-Za-z0-9-]*$/.test(s)) throw new Error('The key may contain only letters, digits and dashes.')
  if (!/^\d+$/.test(kText) || Number(kText) < 1) throw new Error('k must be a whole number of at least 1.')
  return { s, k: Number(kText) }
}

export function buildTrace({ s, k }) {
  const frames = []
  const cleaned = []
  const groups = []
  let start = null
  let end = 0
  const push = fields => frames.push({ i: null, ch: null, cleaned: [...cleaned], groups: [...groups], start, end, result: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'The output is built from the characters that survive the cleaning, so the cleaned list starts empty and fills as the key is scanned.', message: 'Start with an empty cleaned list.' })
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch === '-') {
      push({ phase: 'skip', activeLine: 4, i, ch, why: `The character at position ${i} is a dash. Dashes are only separators in the key, so it is removed and never copied.`, message: `Position ${i}: a dash is removed.` })
    } else {
      cleaned.push(ch.toUpperCase())
      push({ phase: 'keep', activeLine: 5, i, ch, why: `The character '${ch}' at position ${i} is a real key character. The rule keeps it, but in uppercase, so it becomes '${ch.toUpperCase()}'.`, message: `Position ${i}: '${ch}' is kept as '${ch.toUpperCase()}'.` })
    }
  }

  push({ phase: 'check', activeLine: 6, why: `Only the kept characters are grouped. ${cleaned.length} remain after the scan, and the answer is empty only when none remain.`, compare: { left: { label: 'Characters kept', value: cleaned.length }, right: { label: 'Empty', value: 0 }, op: '>', verdict: cleaned.length > 0 ? 'Something remains, so grouping goes ahead.' : 'Nothing remains, so the answer is empty.' }, message: cleaned.length === 0 ? 'Nothing is left after removing dashes.' : `${cleaned.length} characters remain.` })
  if (cleaned.length === 0) {
    push({ phase: 'done', activeLine: 6, why: 'The check found no characters, so there is no group to form. The function stops here and returns the empty string.', message: 'The answer is the empty string.', result: '' })
    return { input: { s, k }, result: '', frames }
  }

  end = cleaned.length
  push({ phase: 'groups', activeLine: 7, why: `Groups are formed from the right, so the boundary starts at the end of the cleaned list, position ${end}.`, message: `The boundary starts at ${end}, the end of the cleaned list.` })
  while (end > 0) {
    push({ phase: 'loop', activeLine: 8, why: `The loop repeats while characters remain to the left of the boundary. ${end} of them remain, so another group must be formed.`, compare: { left: { label: 'Characters left', value: end }, right: { label: 'Empty', value: 0 }, op: '>', verdict: 'Still characters, so keep forming groups.' }, message: `${end} characters remain left of the boundary.` })
    start = Math.max(0, end - k)
    push({ phase: 'window', activeLine: 9, why: `A group holds at most k = ${k} characters. Counting left from the boundary ${end} gives a window starting at ${start}, so the group covers ${end - start} characters.`, message: `Window cleaned[${start}..${end}): at most ${k} characters.` })
    const group = cleaned.slice(start, end).join('')
    groups.unshift(group)
    push({ phase: 'prepend', activeLine: 10, why: `Groups are built from the right, so this one goes in front of the groups already formed. Its characters are "${group}".`, message: `Prepend the group "${group}".` })
    end = start
    push({ phase: 'advance', activeLine: 11, why: `The next group must end where this one began, so the boundary moves to ${end}.`, message: `The boundary moves to ${end}.` })
  }

  const result = groups.join('-')
  push({ phase: 'done', activeLine: 12, why: `The loop stops here because the boundary reached 0, so every character is in a group. The groups are joined with dashes to give the key.`, message: `Join the groups: "${result}".`, result })
  return { input: { s, k }, result, frames }
}

export const code = [
  'FUNCTION licenseKeyFormatting(s, k)',
  '  cleaned ← empty list',
  '  FOR EACH ch IN s',
  '    IF ch is a dash THEN skip it',
  '    ELSE APPEND uppercase(ch) TO cleaned',
  '  IF cleaned is empty THEN RETURN ""',
  '  groups ← empty list; end ← length(cleaned)',
  '  WHILE end > 0',
  '    start ← max(0, end - k)',
  '    PREPEND cleaned[start..end) TO groups',
  '    end ← start',
  '  RETURN join(groups, "-")',
]

export const python = `def license_key_formatting(s, k):
    cleaned = []
    for ch in s:
        if ch == '-':
            continue
        cleaned.append(ch.upper())
    if not cleaned:
        return ''
    groups = []
    end = len(cleaned)
    while end > 0:
        start = max(0, end - k)
        groups.insert(0, ''.join(cleaned[start:end]))
        end = start
    return '-'.join(groups)`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 9, 8: 11, 9: 12, 10: 13, 11: 14, 12: 15 }
