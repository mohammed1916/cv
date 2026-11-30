// Employees Earning More Than Their Managers: report employees whose salary is strictly greater than their manager's.
// Models: SELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary.
// Employees with a null or unmatched managerId never qualify. Official bounds are NOT verified here (see local draft).
// Preset rows may carry a departments list from other tables; this query does not read it.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the employee rows. No manager has been looked up yet.' },
  { id: 'index', label: 'Index by id', description: 'Build a lookup from id to employee so each manager can be found directly.' },
  { id: 'check', label: 'No manager', description: 'A null managerId cannot satisfy a manager comparison, so this employee is skipped.' },
  { id: 'lookup', label: 'Find manager', description: 'Use managerId to fetch the manager row.' },
  { id: 'compare', label: 'Compare salaries', description: 'The employee does not earn more than the manager, so the name is not reported.' },
  { id: 'match', label: 'Earns more', description: 'The employee earns strictly more than the manager, so the name is reported.' },
  { id: 'done', label: 'Complete', description: 'Return the qualifying names in id order.' },
]

// Input is a JSON array of { id, name, salary, managerId } rows. id is the primary key.
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of { id, name, salary, managerId } rows.')
  }
  if (!Array.isArray(rows)) throw new Error('Enter a JSON array of { id, name, salary, managerId } rows.')
  const ids = new Set()
  for (const row of rows) {
    if (!row || !Number.isInteger(row.id)) throw new Error('Every employee needs an integer id.')
    if (ids.has(row.id)) throw new Error(`id ${row.id} appears twice, but id is the primary key.`)
    ids.add(row.id)
    if (typeof row.name !== 'string') throw new Error(`Employee ${row.id} needs a text name.`)
    if (typeof row.salary !== 'number' || !Number.isFinite(row.salary)) throw new Error(`Employee ${row.id} needs a numeric salary.`)
    if (row.managerId !== null && !Number.isInteger(row.managerId)) throw new Error(`Employee ${row.id} needs an integer managerId or null.`)
  }
  return rows.map(row => ({ id: row.id, name: row.name, salary: row.salary, managerId: row.managerId }))
}

export function buildTrace(rows) {
  const frames = []
  const byId = new Map()
  const ordered = [...rows].sort((a, b) => a.id - b.id)
  const output = []
  let current = null
  let manager = null

  const push = fields => frames.push({
    rows: ordered.map(row => ({ ...row })),
    current,
    manager: manager ? { ...manager } : null,
    output: [...output],
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: `We do this step and repeat it until every employee has been checked against a manager. Here there are ${rows.length} employees, and no name has been reported yet.`, message: `Start with ${rows.length} employees.` })

  for (const row of rows) byId.set(row.id, row)
  push({ phase: 'index', activeLine: 2, why: `Each manager is found by id, so every row is stored under its id once. Each later lookup is then a direct jump instead of a scan. ${byId.size} ids are stored now.`, message: `Indexed ${byId.size} employees by id.` })

  for (const row of ordered) {
    current = row.id
    manager = null
    if (row.managerId === null) {
      push({ phase: 'check', activeLine: 5, why: `${row.name} has managerId null, so there is no manager row to compare with. This employee is skipped and the loop moves on.`, message: `${row.name} has no manager, so ${row.name} does not qualify.` })
      continue
    }
    manager = byId.get(row.managerId) ?? null
    push({ phase: 'lookup', activeLine: 6, why: manager
      ? `${row.name} points at manager id ${row.managerId}, which is ${manager.name}. Both salaries are needed next, so the manager row is fetched now.`
      : `${row.name} points at manager id ${row.managerId}, but no row has that id. Without a manager row there is nothing to compare, so this employee is skipped.`,
      message: manager
      ? `${row.name}'s manager is ${manager.name} (id ${manager.id}, salary ${manager.salary}).`
      : `No employee has id ${row.managerId}, so ${row.name} does not qualify.` })
    if (!manager) continue
    if (row.salary > manager.salary) {
      output.push(row.name)
      push({ phase: 'match', activeLine: 7,
        why: `${row.name} earns ${row.salary} and ${manager.name} earns ${manager.salary}. The rule is strictly more, and ${row.salary} is more than ${manager.salary}, so ${row.name} joins the result.`,
        compare: { left: { label: `Salary of ${row.name}`, value: row.salary }, right: { label: `Salary of ${manager.name}`, value: manager.salary }, op: '>', verdict: 'Strictly more, so the name is reported.' },
        message: `${row.name} (${row.salary}) earns more than ${manager.name} (${manager.salary}): report ${row.name}.` })
    } else {
      push({ phase: 'compare', activeLine: 7,
        why: `${row.name} earns ${row.salary} and ${manager.name} earns ${manager.salary}. ${row.salary} is not more than ${manager.salary}, so the rule fails and ${row.name} is not reported.`,
        compare: { left: { label: `Salary of ${row.name}`, value: row.salary }, right: { label: `Salary of ${manager.name}`, value: manager.salary }, op: '<=', verdict: 'Not strictly more, so the name is not reported.' },
        message: `${row.name} (${row.salary}) does not earn more than ${manager.name} (${manager.salary}).` })
    }
  }

  current = null
  manager = null
  push({ phase: 'done', activeLine: 8, why: `The loop stops here because every employee has been checked against their manager. The names that passed the strict salary test are: ${output.length ? output.join(', ') : 'none'}.`, message: output.length ? `Done: ${output.join(', ')}.` : 'Done: nobody earns more than their manager.' })
  return { input: rows, result: [...output], frames }
}

export const code = [
  'FUNCTION employeesEarningMore(employees)',
  '  byId ← map from id to employee',
  '  result ← empty list',
  '  FOR EACH emp IN employees (by id)',
  '    IF emp.managerId is null THEN skip emp',
  '    manager ← byId[emp.managerId]',
  '    IF manager exists AND emp.salary > manager.salary THEN ADD emp.name TO result',
  '  RETURN result',
]

export const python = `def employees_earning_more(employees):
    by_id = {}
    for emp in employees:
        by_id[emp['id']] = emp
    result = []
    for emp in sorted(employees, key=lambda e: e['id']):
        if emp['managerId'] is None:
            continue
        manager = by_id.get(emp['managerId'])
        if manager is not None and emp['salary'] > manager['salary']:
            result.append(emp['name'])
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 9, 7: 10, 8: 12 }
