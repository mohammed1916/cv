// Procedural emulation of: SELECT department_id, COUNT(*) AS student_number FROM student GROUP BY department_id.
// The visual groups student rows only. A department with no students would need the Department table,
// which this trace does not model (the Department table shape is unverified in the local draft).

// Visual limit (not a solver limit): the trace stores one group snapshot per row.
export const VISUAL_ROW_LIMIT = 200

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin the query with no department grouped yet.' },
  { id: 'grouping', label: 'Group row', description: 'Read one student row and add one to its department group.' },
  { id: 'counting', label: 'Count groups', description: 'Every row is grouped, so each department group holds its count.' },
  { id: 'done', label: 'Complete', description: 'Return one result row per department group, ordered by department.' },
]

// Input is a JSON array of student rows: each row needs a student_name string and a numeric department_id.
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of student rows, each with student_name and department_id.')
  }
  if (!Array.isArray(rows)) throw new Error('Input must be an array of student rows.')
  rows.forEach((row, index) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`Row ${index + 1} must be an object.`)
    if (typeof row.student_name !== 'string') throw new Error(`Row ${index + 1} needs a student_name string.`)
    if (!Number.isFinite(row.department_id)) throw new Error(`Row ${index + 1} needs a numeric department_id.`)
  })
  return rows.map(row => ({ student_id: row.student_id, student_name: row.student_name, department_id: row.department_id }))
}

export function buildTrace(rows) {
  if (rows.length > VISUAL_ROW_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_ROW_LIMIT} rows are traced. The grouping itself has no such limit.`)
  }
  const counts = new Map()
  const snapshot = () => Array.from(counts, ([department_id, count]) => ({ department_id, count }))
  const frames = []

  frames.push({
    phase: 'init', activeLine: 1, rowIndex: -1, currentRow: null, groups: [], result: null, done: false, compare: null,
    why: rows.length
      ? `We do this step for each student row and repeat it until every row is counted, then stop and list the totals. There are ${rows.length} row${rows.length === 1 ? '' : 's'} to read, and no department has a count yet.`
      : 'We do this step for each student row and repeat it until every row is counted. There are no rows, so the loop does not run.',
    message: rows.length ? 'Start the query. No department has been grouped yet.' : 'Start the query on an empty table.',
  })

  rows.forEach((row, index) => {
    const before = counts.get(row.department_id) ?? 0
    const next = before + 1
    counts.set(row.department_id, next)
    frames.push({
      phase: 'grouping', activeLine: 2, rowIndex: index, currentRow: { ...row }, groups: snapshot(), result: null, done: false,
      compare: {
        left: { label: `Count of department ${row.department_id} before`, value: before },
        right: { label: 'Seen before', value: 0 },
        op: before === 0 ? '=' : '>',
        verdict: before === 0 ? 'This is the first row for this department, so its group starts now.' : 'The department already has a group, so this row adds to it.',
      },
      why: `Row ${index + 1} is ${row.student_name} in department ${row.department_id}. Its group had ${before} before, so adding this row makes it ${next}. The loop then moves to the next row.`,
      message: `Row ${index + 1}: ${row.student_name} is in department ${row.department_id}, so that group now counts ${next}.`,
    })
  })

  const result = snapshot()
    .sort((a, b) => a.department_id - b.department_id)
    .map(group => ({ department_id: group.department_id, student_number: group.count }))

  frames.push({
    phase: 'counting', activeLine: 3, rowIndex: rows.length - 1, currentRow: null, groups: snapshot(), result: null, done: false, compare: null,
    why: rows.length
      ? `The loop stops here because every one of the ${rows.length} rows has been read. Each department now holds its final count, so the grouping is finished.`
      : 'The loop stops at once because there are no rows. No group exists yet.',
    message: rows.length ? `All ${rows.length} rows are grouped into ${result.length} departments.` : 'There are no rows, so there are no groups.',
  })

  frames.push({
    phase: 'done', activeLine: 3, rowIndex: rows.length - 1, currentRow: null, groups: snapshot(), result, done: true, compare: null,
    why: `Sort the groups by department_id and return ${result.length} result row${result.length === 1 ? '' : 's'}, one for each department that had a student.`,
    message: `Complete. ${result.length} result row${result.length === 1 ? '' : 's'}, one per department.`,
  })

  return { input: rows, result, frames }
}

export const code = [
  'SELECT department_id, COUNT(*) AS student_number',
  'FROM student',
  'GROUP BY department_id;',
]

export const python = `def count_students(students):
    counts = {}
    for student in students:
        dept = student["department_id"]
        counts[dept] = counts.get(dept, 0) + 1
    return sorted(counts.items())`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 6 }
