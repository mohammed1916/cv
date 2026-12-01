// SQL problem. This is a PROCEDURAL EMULATION of the query, not a database engine:
//   SELECT m.name FROM Employee e JOIN Employee m ON e.managerId = m.id
//   GROUP BY e.managerId, m.name HAVING COUNT(*) >= 5
// Rows with a NULL managerId, or a managerId that matches no employee, drop out at the JOIN.
// The official constraints for this problem are not verified against local-reference; the input rules below
// are the project's authored table format.

export const phases = [
  { id: 'init', label: 'Index rows', description: 'Index every employee by id so a managerId can find its manager row.' },
  { id: 'scan', label: 'Read row', description: 'Read the next employee as the report e.' },
  { id: 'join', label: 'JOIN', description: 'Keep the row only when its managerId matches an employee id.' },
  { id: 'group', label: 'GROUP BY', description: 'Add one direct report to that manager group.' },
  { id: 'having_pass', label: 'HAVING passes', description: 'This manager has at least five direct reports, so keep the name.' },
  { id: 'having_fail', label: 'HAVING fails', description: 'This manager has fewer than five direct reports, so drop it.' },
  { id: 'done', label: 'Result', description: 'Return the names that passed HAVING.' },
]

export const THRESHOLD = 5
// Visual limit (not a SQL constraint): the trace copies the group table into each frame.
export const VISUAL_LIMIT = 40

// Rows of "id,name,managerId". managerId may be null, which the input accepts as null, none, or an empty field.
export function parseInput(text) {
  const lines = String(text ?? '').split('\n').map(line => line.trim()).filter(Boolean)
  if (lines.length === 0) throw new Error('Enter at least one row: id,name,managerId')
  if (lines.length > VISUAL_LIMIT) throw new Error(`Visual limit: keep the table to ${VISUAL_LIMIT} rows or fewer.`)
  const rows = lines.map((line, index) => {
    const parts = line.split(',').map(part => part.trim())
    if (parts.length !== 3) throw new Error(`Row ${index + 1}: expected "id,name,managerId"`)
    const id = Number(parts[0])
    if (!Number.isInteger(id)) throw new Error(`Row ${index + 1}: id "${parts[0]}" is not an integer`)
    if (!parts[1]) throw new Error(`Row ${index + 1}: name is empty`)
    const raw = parts[2].toLowerCase()
    let managerId = null
    if (!['null', 'none', ''].includes(raw)) {
      managerId = Number(parts[2])
      if (!Number.isInteger(managerId)) throw new Error(`Row ${index + 1}: managerId "${parts[2]}" is not an integer or null`)
    }
    return { id, name: parts[1], managerId }
  })
  if (new Set(rows.map(row => row.id)).size !== rows.length) throw new Error('Employee ids must be unique')
  return rows
}

export function buildTrace(rows) {
  const byId = new Map(rows.map(row => [row.id, row]))
  const groups = new Map()
  const order = []
  let output = []
  const push = fields => frames.push({
    rowIndex: null, rowId: null, rowName: null, managerId: null, joined: null, why: null, compare: null,
    groups: order.map(id => ({ ...groups.get(id) })), output: [...output], ...fields,
  })
  const frames = []

  push({ phase: 'init', activeLine: 2,
    why: `We join each report to its manager, count the reports per manager, and keep the managers with at least ${THRESHOLD}. First, the ${rows.length} rows are indexed by id so a managerId can find its manager.`,
    message: `Index ${rows.length} employee row(s) by id.` })

  rows.forEach((row, index) => {
    push({ phase: 'scan', rowIndex: index, rowId: row.id, rowName: row.name, managerId: row.managerId, activeLine: 4,
      why: `Row ${index + 1} is ${row.name} (id ${row.id}). Its managerId is ${row.managerId === null ? 'NULL' : row.managerId}, which the JOIN will try to match.`,
      message: `Read row ${index + 1}: ${row.name} (id ${row.id}).` })
    const manager = row.managerId === null ? undefined : byId.get(row.managerId)
    if (!manager) {
      push({ phase: 'join', rowIndex: index, rowId: row.id, rowName: row.name, managerId: row.managerId, joined: false, activeLine: 5,
        why: row.managerId === null
          ? `${row.name} has a NULL managerId, and NULL matches no id, so this row is skipped. The loop moves on to the next row.`
          : `No employee has id ${row.managerId}, so the JOIN finds no manager. This row is skipped and the loop moves on.`,
        compare: { left: { label: 'managerId', value: row.managerId === null ? 'NULL' : row.managerId }, right: { label: 'Matching employee id', value: 'none' }, op: '≠', verdict: 'No match, so the JOIN drops this row.' },
        message: row.managerId === null
          ? `${row.name} has no manager (NULL), so the JOIN drops this row.`
          : `${row.name} points to manager id ${row.managerId}, which matches no employee, so the JOIN drops this row.` })
      return
    }
    push({ phase: 'join', rowIndex: index, rowId: row.id, rowName: row.name, managerId: manager.id, joined: true, activeLine: 5,
      why: `The managerId ${row.managerId} matches the employee id ${manager.id}, so ${manager.name} is this row's manager and the row survives the JOIN.`,
      compare: { left: { label: 'managerId', value: row.managerId }, right: { label: 'Employee id', value: manager.id }, op: '=', verdict: 'They match, so the row joins.' },
      message: `${row.name} joins manager ${manager.name} (id ${manager.id}).` })
    if (!groups.has(manager.id)) {
      groups.set(manager.id, { managerId: manager.id, name: manager.name, count: 0 })
      order.push(manager.id)
    }
    groups.get(manager.id).count += 1
    push({ phase: 'group', rowIndex: index, rowId: row.id, rowName: row.name, managerId: manager.id, joined: true, activeLine: 6,
      why: `GROUP BY the manager puts ${row.name} under ${manager.name}. That group now has ${groups.get(manager.id).count} direct report(s).`,
      message: `Group ${manager.name}: ${groups.get(manager.id).count} direct report(s) so far.` })
  })

  for (const id of order) {
    const group = groups.get(id)
    const passed = group.count >= THRESHOLD
    push({ phase: passed ? 'having_pass' : 'having_fail', managerId: id, activeLine: 7,
      why: `HAVING checks ${group.name}'s count of ${group.count} against ${THRESHOLD}. ${passed ? 'It reaches the threshold, so the name is kept.' : 'It falls short, so the group is dropped.'}`,
      compare: { left: { label: `${group.name}'s reports`, value: group.count }, right: { label: 'Threshold', value: THRESHOLD }, op: passed ? '>=' : '<', verdict: passed ? 'Reaches five, so keep the name.' : 'Fewer than five, so drop the group.' },
      message: passed
        ? `${group.name} has ${group.count} direct reports, which reaches ${THRESHOLD}. Keep the name.`
        : `${group.name} has ${group.count} direct report(s), fewer than ${THRESHOLD}. Drop the group.` })
    if (passed) output = [...output, group.name]
  }

  const result = output
  push({ phase: 'done', activeLine: 8,
    why: `The loop stops here because every manager group has been checked against HAVING. The output is the names that passed: ${result.length ? result.join(', ') : 'none'}.`,
    message: result.length ? `Result: ${result.join(', ')}.` : `Result: no manager has ${THRESHOLD} or more direct reports.` })
  frames.at(-1).output = result
  return { input: rows, result, frames }
}

export const code = [
  'SELECT m.name  -- managers with at least 5 direct reports',
  '  index Employee rows by id (the manager side m)',
  '  counts, names ← empty maps',
  '  FOR EACH e IN Employee AS e',
  '    JOIN Employee AS m: keep e only if e.managerId matches m.id',
  '    GROUP BY e.managerId: COUNT(*) += 1, remember m.name',
  '  HAVING COUNT(*) >= 5: keep each manager group that reaches 5',
  '  RETURN the kept m.name values',
]

export const python = `def managers_with_five_reports(employees):
    by_id = {e["id"]: e for e in employees}
    counts, names = {}, {}
    for e in employees:
        mid = e["managerId"]
        if mid is None or mid not in by_id:
            continue
        counts[mid] = counts.get(mid, 0) + 1
        names[mid] = by_id[mid]["name"]
    return [names[mid] for mid in counts if counts[mid] >= 5]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8, 7: 10, 8: 10 }
