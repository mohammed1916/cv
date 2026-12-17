const COLUMNS = ['id', 'name', 'sex', 'salary']

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object.')
  const { salary } = data
  if (!Array.isArray(salary) || salary.length > 60) throw new Error('Salary must contain at most 60 rows.')
  for (const row of salary) {
    if (!row || typeof row !== 'object' || Array.isArray(row) || !COLUMNS.every(c => c in row)) throw new Error('Salary needs columns id, name, sex, salary.')
    if (!Number.isSafeInteger(row.id) || row.id < 0) throw new Error('id must be a nonnegative integer.')
    if (typeof row.name !== 'string' || row.name.length < 1 || row.name.length > 40) throw new Error('Names must contain 1-40 characters.')
    if (row.sex !== 'm' && row.sex !== 'f') throw new Error('sex must be m or f.')
    if (!Number.isSafeInteger(row.salary) || row.salary < 0) throw new Error('Salary amounts must be nonnegative.')
  }
  if (new Set(salary.map(r => r.id)).size !== salary.length) throw new Error('Salary primary keys must be unique.')
  return { salary }
}

// One UPDATE with CASE: every row's new sex is chosen from its own ORIGINAL value, so nothing is flipped twice.
export function buildTrace({ salary }) {
  const answer = []
  let toF = 0
  let toM = 0
  const view = (activeRow, extra = {}) => ({
    sequence: salary.map(r => r.sex),
    index: -1,
    metrics: { mToF: toF, fToM: toM },
    sourceRecords: { label: 'Salary before update (original sex is read)', columns: COLUMNS, rows: salary, activeRow },
    resultRecords: { label: 'Salary after update (rows written so far)', columns: COLUMNS, rows: answer.map(r => ({ ...r })), activeRow: answer.length - 1 },
    ...extra,
  })
  const frames = [{ ...view(-1), phase: 'start', activeLine: 1, message: 'A single UPDATE with CASE flips m to f and f to m. Each row decides from its own original value.' }]
  const table = []
  salary.forEach((row, i) => {
    const sex = row.sex === 'm' ? 'f' : 'm'
    answer.push({ ...row, sex })
    if (sex === 'f') toF++
    else toM++
    table.push([row.id, row.name, row.sex, sex === 'f' ? 'm -> f' : 'f -> m', sex])
    frames.push({
      ...view(i, {
        index: i,
        marks: { [i]: `${row.sex} -> ${sex}` },
        tableHeaders: ['id', 'name', 'original sex', 'CASE branch', 'new sex'],
        tableCaption: 'CASE decisions (name and salary are copied unchanged)',
        table: table.map(r => [...r]),
      }),
      phase: 'update', activeLine: 3,
      message: `Employee ${row.name} (id ${row.id}) was ${row.sex}; the CASE writes ${sex}. Name and salary stay the same.`,
    })
  })
  const result = answer.map(r => ({ ...r }))
  frames.push({
    ...frames.at(-1), index: -1, marks: undefined,
    resultRecords: { label: 'Final table', columns: COLUMNS, rows: result, activeRow: -1 },
    phase: 'done', activeLine: 6, result,
    message: `Updated ${salary.length} rows in one statement: ${toF} became f and ${toM} became m.`,
  })
  return { input: { salary }, result, frames }
}

export const phases = [
  { id: 'start', label: 'Set up', description: 'Plan one UPDATE that swaps the stored m and f values.' },
  { id: 'inspect', label: 'Decide', description: 'Each row chooses the opposite of its own original value, so a second pass never re-flips it.' },
  { id: 'update', label: 'Flip a row', description: 'The CASE writes the opposite category; other columns are untouched.' },
  { id: 'done', label: 'Return', description: 'Return the updated table snapshot.' },
]

export const code = `const result = []
for (const row of salary) {
  const sex = row.sex === 'm' ? 'f' : 'm'   // CASE branch from the original value
  result.push({ ...row, sex })              // other fields retained
}
return result`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def swapCategories(salary):
    answer = []
    for row in salary:
        updated = dict(row)
        updated['sex'] = 'f' if row['sex'] == 'm' else 'm'  # step: swap
        answer.append(updated)
    return answer  # step: return`
