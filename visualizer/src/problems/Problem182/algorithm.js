// Duplicate Emails: report each email that appears in more than one row, once.
// Models: SELECT email FROM Person GROUP BY email HAVING COUNT(*) > 1.
// Output is sorted ascending by email for determinism. Official bounds are NOT verified here (see local draft).

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the Person rows. No email has been counted yet.' },
  { id: 'count', label: 'Count email', description: 'Add one to the count for this row\'s email.' },
  { id: 'scan', label: 'Scan groups', description: 'Visit each distinct email in sorted order and read its count.' },
  { id: 'match', label: 'Count above one', description: 'The email appears more than once, so it is reported once.' },
  { id: 'skip', label: 'Count of one', description: 'The email appears only once, so it is not reported.' },
  { id: 'done', label: 'Complete', description: 'Return every duplicated email once.' },
]

// Input is a JSON array of { id, email } rows. id is the primary key, so it must be unique.
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of { id, email } rows.')
  }
  if (!Array.isArray(rows)) throw new Error('Enter a JSON array of { id, email } rows.')
  const ids = new Set()
  for (const row of rows) {
    if (!row || !Number.isInteger(row.id)) throw new Error('Every row needs an integer id.')
    if (ids.has(row.id)) throw new Error(`id ${row.id} appears twice, but id is the primary key.`)
    ids.add(row.id)
    if (typeof row.email !== 'string') throw new Error(`Row ${row.id} needs a text email.`)
  }
  return rows.map(row => ({ id: row.id, email: row.email }))
}

export function buildTrace(rows) {
  const frames = []
  const counts = new Map()
  const output = []
  let current = null

  const snapCounts = () => [...counts].map(([email, count]) => ({ email, count }))
  const push = fields => frames.push({
    rows: rows.map(row => ({ ...row })),
    counts: snapCounts(),
    current,
    output: [...output],
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, message: `Start with ${rows.length} rows and no counts.` })

  for (const row of rows) {
    current = row.email
    counts.set(row.email, (counts.get(row.email) ?? 0) + 1)
    push({ phase: 'count', activeLine: 3, message: `Row ${row.id}: '${row.email}' now has ${counts.get(row.email)}.` })
  }

  const emails = [...counts.keys()].sort()
  for (const email of emails) {
    current = email
    const count = counts.get(email)
    push({ phase: 'scan', activeLine: 5, message: `Check '${email}' with count ${count}.` })
    if (count > 1) {
      output.push(email)
      push({ phase: 'match', activeLine: 6, message: `'${email}' appears ${count} times: report it once.` })
    } else {
      push({ phase: 'skip', activeLine: 6, message: `'${email}' appears once: skip.` })
    }
  }

  current = null
  push({ phase: 'done', activeLine: 7, message: output.length ? `Done: ${output.length} duplicated email(s).` : 'Done: no email is duplicated.' })
  return { input: rows, result: [...output], frames }
}

export const code = [
  'FUNCTION duplicateEmails(persons)',
  '  counts ← empty map',
  '  FOR EACH p IN persons: counts[p.email] ← counts[p.email] + 1',
  '  result ← empty list',
  '  FOR EACH email IN sorted keys of counts',
  '    IF counts[email] > 1 THEN ADD email TO result',
  '  RETURN result',
]

export const python = `def duplicate_emails(persons):
    counts = {}
    for p in persons:
        counts[p['email']] = counts.get(p['email'], 0) + 1
    result = []
    for email in sorted(counts):
        if counts[email] > 1:
            result.append(email)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 9 }
