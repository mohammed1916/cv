// Procedural emulation of a self-join SQL query. For every employee and every recorded month except that
// employee's latest recorded month, sum the salary of that month and of the two calendar months before it.
// Months without a row contribute nothing. The rule is taken from the local draft and is NOT verified against
// the official statement. The (id, month) uniqueness rule is an assumption of this trace.

// Visual limit (not a solver limit): the trace stores the results collected so far in every frame.
export const VISUAL_ROW_LIMIT = 120

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin the query over the Employee rows.' },
  { id: 'window', label: 'Window', description: 'Find the rows of the same employee in this month and the two months before it.' },
  { id: 'skip_latest', label: 'Skip latest month', description: 'The latest recorded month of an employee is left out of the output.' },
  { id: 'store', label: 'Store row', description: 'Store the window sum for this employee and month.' },
  { id: 'sort', label: 'Order output', description: 'Order the stored rows by id ascending, then month descending.' },
  { id: 'done', label: 'Complete', description: 'Return every stored row.' },
]

// Input is a JSON array of {id, month, salary}. Month must be an integer from 1 to 12 (calendar months).
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of objects with id, month and salary.')
  }
  if (!Array.isArray(rows)) throw new Error('Input must be an array of employee rows.')
  const seen = new Set()
  rows.forEach((row, index) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`Row ${index + 1} must be an object.`)
    if (!Number.isFinite(row.id)) throw new Error(`Row ${index + 1} needs a numeric id.`)
    if (!Number.isInteger(row.month) || row.month < 1 || row.month > 12) throw new Error(`Row ${index + 1} needs a month from 1 to 12.`)
    if (!Number.isFinite(row.salary)) throw new Error(`Row ${index + 1} needs a numeric salary.`)
    const key = `${row.id}/${row.month}`
    if (seen.has(key)) throw new Error(`Employee ${row.id} has two rows for month ${row.month}. This trace assumes (id, month) is unique.`)
    seen.add(key)
  })
  return rows.map(row => ({ id: row.id, month: row.month, salary: row.salary }))
}

export function buildTrace(rows) {
  if (rows.length > VISUAL_ROW_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_ROW_LIMIT} rows are traced. The window rule itself has no such limit.`)
  }
  const sorted = [...rows].sort((a, b) => a.id - b.id || a.month - b.month)
  const latest = new Map()
  for (const row of sorted) latest.set(row.id, Math.max(latest.get(row.id) ?? row.month, row.month))

  const frames = []
  const stored = []
  const base = { results: null, result: null, done: false, windowRows: [], sum: null, currentRow: null, excluded: false, why: '', compare: null }

  frames.push({ ...base, phase: 'start', activeLine: 1, results: [],
    why: `We do this step for each employee row and repeat it until every row has been checked, then order and stop. No row has been stored yet, and the query starts with ${sorted.length} row${sorted.length === 1 ? '' : 's'} to check.`,
    message: 'Start the query. No row has been stored yet.' })

  sorted.forEach((row, index) => {
    const windowRows = sorted
      .filter(other => other.id === row.id && other.month >= row.month - 2 && other.month <= row.month)
      .map(other => ({ month: other.month, salary: other.salary }))
    const sum = windowRows.reduce((total, other) => total + other.salary, 0)
    const isLatest = row.month === latest.get(row.id)
    frames.push({
      ...base, phase: 'window', activeLine: 3, currentRow: { ...row }, windowRows, sum, results: stored.map(r => ({ ...r })),
      rowIndex: index,
      compare: {
        left: { label: `Month of ${row.id}`, value: row.month },
        right: { label: 'Latest month', value: latest.get(row.id) },
        op: isLatest ? '=' : '<',
        verdict: isLatest ? 'This is the latest month, so it will be skipped.' : 'Not the latest month, so this window will be stored.',
      },
      why: `For employee ${row.id} and month ${row.month}, the window covers months ${row.month - 2} to ${row.month}. It adds the rows that exist in that range, giving a sum of ${sum} from ${windowRows.length} row${windowRows.length === 1 ? '' : 's'}.`,
      message: `Employee ${row.id}, month ${row.month}: the window holds ${windowRows.length} row${windowRows.length === 1 ? '' : 's'} totalling ${sum}.`,
    })
    if (isLatest) {
      frames.push({
        ...base, phase: 'skip_latest', activeLine: 4, currentRow: { ...row }, windowRows, sum, excluded: true,
        results: stored.map(r => ({ ...r })), rowIndex: index,
        why: `Month ${row.month} is the latest month for employee ${row.id}. The filter drops it, so the loop moves on without storing anything for this row.`,
        message: `Month ${row.month} is employee ${row.id}'s latest month, so it is not output.`,
      })
      return
    }
    stored.push({ id: row.id, month: row.month, salary: sum })
    frames.push({
      ...base, phase: 'store', activeLine: 5, currentRow: { ...row }, windowRows, sum, results: stored.map(r => ({ ...r })),
      rowIndex: index,
      why: `Store the window sum ${sum} for employee ${row.id} in month ${row.month}. The next row is checked the same way.`,
      message: `Store employee ${row.id}, month ${row.month} with salary ${sum}.`,
    })
  })

  const result = [...stored].sort((a, b) => a.id - b.id || b.month - a.month)
  frames.push({ ...base, phase: 'sort', activeLine: 6, results: result.map(r => ({ ...r })),
    why: 'Every row has been checked, so the loop stops here. The stored rows are now put in output order: id ascending, and months descending within each id.',
    message: 'Order by id ascending, then month descending.' })
  frames.push({
    ...base, phase: 'done', activeLine: 6, results: result.map(r => ({ ...r })), done: true, result: result.map(r => ({ ...r })),
    why: `The sort is complete, so the query returns these ${result.length} stored row${result.length === 1 ? '' : 's'}.`,
    message: `Complete. ${result.length} output row${result.length === 1 ? '' : 's'}.`,
  })

  return { input: rows, result, frames }
}

export const code = [
  'SELECT e.id, e.month, SUM(e2.salary) AS salary',
  'FROM employee e JOIN employee e2',
  '  ON e.id = e2.id AND e2.month BETWEEN e.month - 2 AND e.month',
  'WHERE e.month < (SELECT MAX(month) FROM employee WHERE id = e.id)',
  'GROUP BY e.id, e.month',
  'ORDER BY e.id, e.month DESC;',
]

export const python = `def cumulative_salary(rows):
    by_id = {}
    for emp_id, month, salary in rows:
        by_id.setdefault(emp_id, {})[month] = salary
    out = []
    for emp_id in sorted(by_id):
        months = by_id[emp_id]
        latest = max(months)
        for month in sorted(months, reverse=True):
            if month == latest:
                continue
            total = sum(months.get(m, 0) for m in (month - 2, month - 1, month))
            out.append((emp_id, month, total))
    return out`

// Pseudocode (SQL) line -> Python line. Line 1 is the query start, 2 the join source, 3 the window sum,
// 4 the latest-month filter, 5 the stored row, 6 the final order.
export const pythonLineMap = { 1: 2, 2: 3, 3: 12, 4: 10, 5: 13, 6: 14 }
