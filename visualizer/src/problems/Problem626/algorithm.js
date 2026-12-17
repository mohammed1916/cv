const COLUMNS = ['id', 'student']

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object.')
  const { seat } = data
  if (!Array.isArray(seat) || seat.length > 60) throw new Error('Seat must contain at most 60 rows.')
  for (const row of seat) {
    if (!row || typeof row !== 'object' || Array.isArray(row) || !COLUMNS.every(c => c in row)) throw new Error('Seat needs columns id, student.')
    if (!Number.isSafeInteger(row.id) || row.id < 0) throw new Error('id must be a nonnegative integer.')
    if (typeof row.student !== 'string' || row.student.length < 1 || row.student.length > 40) throw new Error('Names must contain 1-40 characters.')
  }
  if (new Set(seat.map(r => r.id)).size !== seat.length) throw new Error('Seat primary keys must be unique.')
  if (![...seat].sort((a, b) => a.id - b.id).every((r, i) => r.id === i + 1)) throw new Error('Seat IDs must be consecutive starting at one.')
  return { seat }
}

// Seat ids stay fixed; only the student column moves. Each odd seat trades with the next one.
export function buildTrace({ seat }) {
  const sorted = [...seat].sort((a, b) => a.id - b.id).map(row => ({ ...row }))
  const answer = sorted.map(row => ({ ...row }))
  const names = () => answer.map(r => r.student)
  const base = (extra) => ({
    sequence: names(),
    index: -1,
    metrics: {},
    sourceRecords: { label: 'Seat (original)', columns: COLUMNS, rows: sorted, ...(extra.activeRow !== undefined ? { activeRow: extra.activeRow } : {}) },
    resultRecords: { label: 'Seat after exchanging (ids stay, students move)', columns: COLUMNS, rows: answer.map(r => ({ ...r })), activeRow: extra.activeRow ?? -1 },
    ...extra.rest,
  })
  const frames = [{
    ...base({ rest: { tableHeaders: ['Seat', 'Student before', 'Takes student from', 'Student after'], table: sorted.map(r => [r.id, r.student, '?', r.student]), tableCaption: 'Seat pairing (odd seat n pairs with n + 1)' } }),
    phase: 'start', activeLine: 1,
    message: 'Seat ids are fixed. Odd seats will trade students with the next seat; an unpaired last seat keeps its student.',
  }]
  const table = sorted.map(r => [r.id, r.student, '?', r.student])
  for (let i = 0; i < answer.length; i += 2) {
    const paired = i + 1 < answer.length
    if (paired) {
      ;[answer[i].student, answer[i + 1].student] = [answer[i + 1].student, answer[i].student]
      table[i] = [sorted[i].id, sorted[i].student, `seat ${sorted[i + 1].id}`, answer[i].student]
      table[i + 1] = [sorted[i + 1].id, sorted[i + 1].student, `seat ${sorted[i].id}`, answer[i + 1].student]
    } else {
      table[i] = [sorted[i].id, sorted[i].student, 'nobody (stays)', sorted[i].student]
    }
    frames.push({
      ...base({ activeRow: i, rest: { tableHeaders: ['Seat', 'Student before', 'Takes student from', 'Student after'], table: table.map(r => [...r]), tableCaption: 'Seat pairing (odd seat n pairs with n + 1)', marks: paired ? { [i]: 'swap', [i + 1]: 'swap' } : { [i]: 'alone' }, window: paired ? [i, i + 1] : [i, i], metrics: { pairStart: sorted[i].id, paired } } }),
      index: i, phase: 'update', activeLine: paired ? 4 : 7,
      message: paired
        ? `Seats ${sorted[i].id} and ${sorted[i + 1].id} exchange students: ${sorted[i].student} and ${sorted[i + 1].student} trade places, ids stay.`
        : `Seat ${sorted[i].id} is the last odd seat with no partner, so ${sorted[i].student} stays.`,
    })
  }
  const result = answer.map(r => ({ ...r }))
  frames.push({
    ...frames.at(-1), index: -1, marks: undefined, window: undefined,
    resultRecords: { label: 'Final result', columns: COLUMNS, rows: result, activeRow: -1 },
    sourceRecords: { label: 'Seat (original)', columns: COLUMNS, rows: sorted },
    phase: 'done', activeLine: 9, result,
    message: `Return the seats ordered by id. ${answer.length % 2 ? 'The odd final student kept the seat.' : 'Every seat swapped.'}`,
  })
  return { input: { seat }, result, frames }
}

export const phases = [
  { id: 'start', label: 'Set up', description: 'Order the continuous seat ids; ids never change, only students move.' },
  { id: 'inspect', label: 'Decide', description: 'An odd seat takes the next student and an even seat takes the previous one; an odd final seat has no partner.' },
  { id: 'update', label: 'Swap a pair', description: 'Exchange the two students of the current pair while the ids stay in place.' },
  { id: 'done', label: 'Return', description: 'Return the records ordered by seat id.' },
]

export const code = `const rows = [...seat].sort((a, b) => a.id - b.id).map(r => ({ ...r }))
for (let i = 0; i < rows.length; i += 2) {
  if (i + 1 < rows.length) {
    const t = rows[i].student
    rows[i].student = rows[i + 1].student
    rows[i + 1].student = t
  } // else: last odd seat keeps its student
}
return rows`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def exchangeSeats(seat):
    answer = [dict(row) for row in sorted(seat, key=lambda row: row['id'])]
    for index in range(0, len(answer) - 1, 2):
        answer[index]['student'], answer[index + 1]['student'] = (
            answer[index + 1]['student'], answer[index]['student'])  # step: swap
    return answer  # step: return`
