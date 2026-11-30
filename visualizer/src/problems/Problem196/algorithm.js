// SQL task (emulated): delete every row whose email already appears on a row with a smaller id.
// The SQL answer is a DELETE statement; this module emulates its set semantics row by row.
// The SQL text itself is NOT executed by the visual. The Python test checks an equivalent SELECT in sqlite.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with every row in the Person table.' },
  { id: 'scan', label: 'Pick row', description: 'Take the next row as p1 and look for a smaller-id row with the same email.' },
  { id: 'compare', label: 'Compare', description: 'Compare p1 with a row p2: same email and smaller id?' },
  { id: 'mark', label: 'Mark delete', description: 'p1 has a smaller-id twin, so it is marked for deletion.' },
  { id: 'keep', label: 'Keep', description: 'No smaller-id twin exists, so p1 is the kept row for its email.' },
  { id: 'done', label: 'Complete', description: 'Delete the marked rows; the remaining ids are the answer.' },
]

export const VISUAL_ROW_LIMIT = 12

// Assumed (unverified against the raw statement): ids are unique integers and emails are strings.
export function parseInput(text) {
  let rows
  try {
    rows = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Input must be a JSON array of rows with "id" and "email".')
  }
  if (!Array.isArray(rows)) throw new Error('Input must be a JSON array of rows.')
  if (rows.length > VISUAL_ROW_LIMIT) throw new Error(`The visual shows at most ${VISUAL_ROW_LIMIT} rows.`)
  const seen = new Set()
  for (const row of rows) {
    if (!Number.isInteger(row?.id)) throw new Error('Every row needs an integer "id".')
    if (typeof row.email !== 'string') throw new Error('Every row needs a text "email".')
    if (seen.has(row.id)) throw new Error(`Duplicate id ${row.id}; ids must be unique (assumed).`)
    seen.add(row.id)
  }
  return rows.map(row => ({ id: row.id, email: row.email }))
}

export function buildTrace(rows) {
  const frames = []
  const kept = []
  const marked = []
  const push = fields => frames.push({ p1: null, p2: null, matched: false, why: '', compare: null, kept: [...kept], marked: [...marked], activeLine: 1, ...fields })

  push({ phase: 'init', why: `The table starts unchanged, with nothing marked yet. There are ${rows.length} row${rows.length === 1 ? '' : 's'} to check, one at a time.`,
    message: `${rows.length} row${rows.length === 1 ? '' : 's'} in Person. Delete every row that has a smaller-id twin with the same email.` })

  for (const p1 of rows) {
    push({ phase: 'scan', p1: p1.id, activeLine: 1,
      why: `Row ${p1.id} with email "${p1.email}" is next. Before we decide whether it stays, we look for a row with the same email and a smaller id.`,
      message: `Row ${p1.id} (${p1.email}): look for a smaller-id row with the same email.` })
    let duplicate = false
    let twin = null
    for (const p2 of rows) {
      const matched = p2.email === p1.email && p2.id < p1.id
      const sameEmail = p2.email === p1.email
      const verdict = p2.id === p1.id ? 'It is the same row, so it is not a smaller-id twin.'
        : !sameEmail ? 'Different email, so it is not a twin.'
          : matched ? `Same email and smaller id, so row ${p1.id} is a duplicate.`
            : 'Same email, but the id is larger, so it is not a twin.'
      push({ phase: 'compare', p1: p1.id, p2: p2.id, matched, activeLine: 3,
        why: `Row ${p2.id} is checked against row ${p1.id}. A twin needs the same email and a smaller id, and ${matched ? 'both hold here.' : 'at least one fails here.'}`,
        compare: { left: { label: `Email of row ${p2.id}`, value: p2.email }, right: { label: `Email of row ${p1.id}`, value: p1.email }, op: sameEmail ? '=' : '!=', verdict },
        message: `Compare with row ${p2.id}: ${matched ? 'same email and smaller id.' : 'not a smaller-id twin.'}` })
      if (matched) {
        duplicate = true
        twin = p2.id
        break
      }
    }
    if (duplicate) {
      marked.push(p1.id)
      push({ phase: 'mark', p1: p1.id, p2: null, matched: true, activeLine: 4,
        why: `The inner loop stops here because row ${twin} has the same email and a smaller id. Row ${p1.id} is marked for deletion and needs no more checks.`,
        message: `Row ${p1.id} is marked for deletion.` })
    } else {
      kept.push(p1.id)
      push({ phase: 'keep', p1: p1.id, p2: null, matched: false, activeLine: 5,
        why: `Every row was checked against row ${p1.id} and none is a smaller-id twin. Row ${p1.id} is the first row for "${p1.email}", so it stays.`,
        message: `Row ${p1.id} is the smallest id for "${p1.email}", so it stays.` })
    }
  }

  const result = [...kept].sort((a, b) => a - b)
  push({ phase: 'done', p1: null, p2: null, matched: false, activeLine: 6,
    why: `The loop stops here because every row has been checked. ${result.length} row${result.length === 1 ? '' : 's'} stay and ${marked.length} ${marked.length === 1 ? 'is' : 'are'} deleted.`,
    message: `Done. Delete ${marked.length} row${marked.length === 1 ? '' : 's'}; ${result.length} remain.` })
  return { input: rows, result, frames }
}

export const code = [
  'FOR EACH row p1 IN Person',
  '  FOR EACH row p2 IN Person',
  '    IF p2.email = p1.email AND p2.id < p1.id THEN',
  '      MARK p1 for deletion, then leave the inner loop',
  '  (no match: p1 keeps the smallest id for its email)',
  'DELETE the marked rows; the remaining ids are the answer',
]

export const python = `def delete_duplicates(rows):
    kept = []
    for p1 in rows:
        duplicate = False
        for p2 in rows:
            if p2['email'] == p1['email'] and p2['id'] < p1['id']:
                duplicate = True
                break
        if not duplicate:
            kept.append(p1)
    return sorted(row['id'] for row in kept)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 5, 3: 6, 4: 7, 5: 10, 6: 11 }
