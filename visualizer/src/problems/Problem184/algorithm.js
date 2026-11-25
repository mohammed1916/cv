// SQL problem (MySQL-style). Each employee is kept when its salary equals the MAX salary of
// its own department (a correlated subquery). Kept rows are then joined to Department names.
// The trace shows the subquery scanning the department members for every outer employee.

export const phases = [
  { id: 'scan', label: 'Outer row', description: 'FROM Employee e: take the next employee as the outer row.' },
  { id: 'subquery', label: 'Subquery MAX', description: 'SELECT MAX(e2.salary) over employees in the same department, scanned one at a time.' },
  { id: 'where', label: 'Compare salary', description: 'WHERE e.salary = the department maximum: keep the row only when they are equal.' },
  { id: 'join', label: 'Join department', description: 'JOIN Department d: attach the department name. A department id with no match drops the row.' },
  { id: 'emit', label: 'Emit row', description: 'SELECT d.name, e.name, e.salary: add the row to the result.' },
  { id: 'done', label: 'Complete', description: 'Every employee tied at the department maximum has been returned.' },
]

function requireInteger(value, label) {
  if (!Number.isInteger(value)) throw new Error(`${label} must be an integer.`)
}

// Input is JSON: { "employees": [{ id, name, salary, managerId, departmentId }], "departments": [{ id, name }] }.
// Official constraints (unverified here): ids are unique integers and salaries are integers.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON with "employees" and "departments" arrays.')
  }
  if (!value || !Array.isArray(value.employees) || !Array.isArray(value.departments)) {
    throw new Error('Input needs "employees" and "departments" arrays.')
  }
  const employees = value.employees.map(row => {
    requireInteger(row.id, 'Employee id')
    requireInteger(row.salary, 'Employee salary')
    requireInteger(row.departmentId, 'Employee departmentId')
    if (typeof row.name !== 'string') throw new Error('Employee name must be a string.')
    return { id: row.id, name: row.name, salary: row.salary, managerId: row.managerId ?? null, departmentId: row.departmentId }
  })
  const departments = value.departments.map(row => {
    requireInteger(row.id, 'Department id')
    if (typeof row.name !== 'string') throw new Error('Department name must be a string.')
    return { id: row.id, name: row.name }
  })
  for (const [rows, label] of [[employees, 'Employee'], [departments, 'Department']]) {
    const seen = new Set()
    for (const row of rows) {
      if (seen.has(row.id)) throw new Error(`${label} id ${row.id} appears more than once.`)
      seen.add(row.id)
    }
  }
  return { employees, departments }
}

export function buildTrace(input) {
  const frames = []
  const names = new Map(input.departments.map(d => [d.id, d.name]))
  const statuses = input.employees.map(() => 'pending')
  const result = []

  const snapshot = fields => frames.push({
    ...fields,
    rows: input.employees.map((e, i) => ({ id: e.id, name: e.name, salary: e.salary, departmentId: e.departmentId, status: statuses[i] })),
    result: result.map(row => ({ ...row })),
  })

  input.employees.forEach((outer, i) => {
    statuses[i] = 'checking'
    snapshot({ phase: 'scan', current: i, probe: -1, groupMax: null, activeLine: 6,
      message: `Outer row: ${outer.name} in department ${outer.departmentId} with salary ${outer.salary}.` })

    let groupMax = null
    input.employees.forEach((member, j) => {
      if (member.departmentId !== outer.departmentId) return
      groupMax = groupMax === null ? member.salary : Math.max(groupMax, member.salary)
      snapshot({ phase: 'subquery', current: i, probe: j, groupMax, activeLine: 10,
        message: `MAX over department ${outer.departmentId}: scanned ${member.name} (${member.salary}), running max ${groupMax}.` })
    })

    const keep = outer.salary === groupMax
    snapshot({ phase: 'where', current: i, probe: -1, groupMax, activeLine: 9,
      message: keep
        ? `${outer.salary} equals the department maximum ${groupMax}: keep ${outer.name}.`
        : `${outer.salary} is below the department maximum ${groupMax}: drop ${outer.name}.` })

    if (!keep) {
      statuses[i] = 'dropped'
      return
    }
    if (!names.has(outer.departmentId)) {
      statuses[i] = 'dropped'
      snapshot({ phase: 'join', current: i, probe: -1, groupMax, activeLine: 7,
        message: `No Department row with id ${outer.departmentId}: the inner join drops ${outer.name}.` })
      return
    }
    const departmentName = names.get(outer.departmentId)
    snapshot({ phase: 'join', current: i, probe: -1, groupMax, activeLine: 7,
      message: `Join department ${outer.departmentId} to "${departmentName}".` })
    statuses[i] = 'kept'
    result.push({ Department: departmentName, Employee: outer.name, Salary: outer.salary })
    snapshot({ phase: 'emit', current: i, probe: -1, groupMax, activeLine: 2,
      message: `Emit ${departmentName} / ${outer.name} / ${outer.salary}.` })
  })

  snapshot({ phase: 'done', current: -1, probe: -1, groupMax: null, activeLine: 13,
    message: `Done. ${result.length} row${result.length === 1 ? '' : 's'} returned.` })
  return { input, result: result.map(row => ({ ...row })), frames }
}

// The SQL shown in the code panel.
export const code = [
  '-- Department Highest Salary (MySQL)',
  'SELECT',
  '    d.name AS Department,',
  '    e.name AS Employee,',
  '    e.salary AS Salary',
  'FROM Employee AS e',
  'JOIN Department AS d',
  '    ON e.departmentId = d.id',
  'WHERE e.salary = (',
  '    SELECT MAX(e2.salary)',
  '    FROM Employee AS e2',
  '    WHERE e2.departmentId = e.departmentId',
  ');',
]

export const python = `def department_highest_salary(employees, departments):
    dept_names = {d["id"]: d["name"] for d in departments}
    result = []
    for e in employees:
        group = [x["salary"] for x in employees if x["departmentId"] == e["departmentId"]]
        top = max(group)
        if e["salary"] == top and e["departmentId"] in dept_names:
            result.append({"Department": dept_names[e["departmentId"]], "Employee": e["name"], "Salary": e["salary"]})
    return result`

// SQL line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 8, 3: 8, 4: 8, 5: 8, 6: 4, 7: 2, 8: 7, 9: 7, 10: 6, 11: 5, 12: 5, 13: 9 }
