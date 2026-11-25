// SQL problem (MySQL 8+). A CTE gives every employee DENSE_RANK() within its department
// (ORDER BY salary DESC), then the outer query joins Department and keeps rank <= 3.
// Dense ranks count distinct salaries, so ties share a rank and more than three employees can return.

export const phases = [
  { id: 'scan', label: 'Partition row', description: 'FROM Employee: take the next employee; its department is the partition.' },
  { id: 'rank', label: 'DENSE_RANK', description: 'Rank = 1 + the number of distinct larger salaries in the same department.' },
  { id: 'filter', label: 'WHERE rnk <= 3', description: 'Keep the row only when its dense rank is 1, 2 or 3.' },
  { id: 'join', label: 'Join department', description: 'JOIN Department: attach the department name. No match drops the row.' },
  { id: 'emit', label: 'Emit row', description: 'SELECT the department, employee and salary for the kept row.' },
  { id: 'done', label: 'Complete', description: 'Every kept row has been returned, including ties at ranks 1 to 3.' },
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
  const ranks = input.employees.map(() => null)
  const result = []

  const snapshot = fields => frames.push({
    ...fields,
    rows: input.employees.map((e, i) => ({
      id: e.id, name: e.name, salary: e.salary, departmentId: e.departmentId, rank: ranks[i], status: statuses[i],
    })),
    result: result.map(row => ({ ...row })),
  })

  input.employees.forEach((employee, i) => {
    statuses[i] = 'checking'
    snapshot({ phase: 'scan', current: i, partition: [], activeLine: 11, message: `Next row: ${employee.name}, department ${employee.departmentId}, salary ${employee.salary}.` })

    const sameDepartment = input.employees.filter(x => x.departmentId === employee.departmentId)
    const partition = [...new Set(sameDepartment.map(x => x.salary))].sort((a, b) => b - a)
    const higher = partition.filter(salary => salary > employee.salary)
    const rank = higher.length + 1
    ranks[i] = rank
    snapshot({ phase: 'rank', current: i, partition, activeLine: 7,
      message: `DENSE_RANK in department ${employee.departmentId}: distinct salaries above ${employee.salary} are [${higher.join(', ') || 'none'}], so rank ${rank}.` })

    const keep = rank <= 3
    snapshot({ phase: 'filter', current: i, partition, activeLine: 20,
      message: keep ? `rnk ${rank} <= 3: keep ${employee.name}.` : `rnk ${rank} is above 3: drop ${employee.name}.` })

    if (!keep) {
      statuses[i] = 'dropped'
      return
    }
    if (!names.has(employee.departmentId)) {
      statuses[i] = 'dropped'
      snapshot({ phase: 'join', current: i, partition, activeLine: 18,
        message: `No Department row with id ${employee.departmentId}: the join drops ${employee.name}.` })
      return
    }
    const departmentName = names.get(employee.departmentId)
    snapshot({ phase: 'join', current: i, partition, activeLine: 18,
      message: `Join department ${employee.departmentId} to "${departmentName}".` })
    statuses[i] = 'kept'
    result.push({ Department: departmentName, Employee: employee.name, Salary: employee.salary })
    snapshot({ phase: 'emit', current: i, partition, activeLine: 14,
      message: `Emit ${departmentName} / ${employee.name} / ${employee.salary} (rank ${rank}).` })
  })

  snapshot({ phase: 'done', current: -1, partition: [], activeLine: 13,
    message: `Done. ${result.length} row${result.length === 1 ? '' : 's'} with rank 1 to 3.` })
  return { input, result: result.map(row => ({ ...row })), frames }
}

// The SQL shown in the code panel.
export const code = [
  '-- Department Top Three Salaries (MySQL 8+)',
  'WITH ranked AS (',
  '    SELECT',
  '        e.departmentId,',
  '        e.name,',
  '        e.salary,',
  '        DENSE_RANK() OVER (',
  '            PARTITION BY e.departmentId',
  '            ORDER BY e.salary DESC',
  '        ) AS rnk',
  '    FROM Employee AS e',
  ')',
  'SELECT',
  '    d.name AS Department,',
  '    r.name AS Employee,',
  '    r.salary AS Salary',
  'FROM ranked AS r',
  'JOIN Department AS d',
  '    ON r.departmentId = d.id',
  'WHERE r.rnk <= 3;',
]

export const python = `def department_top_three_salaries(employees, departments):
    dept_names = {d["id"]: d["name"] for d in departments}
    result = []
    for e in employees:
        higher = {x["salary"] for x in employees
                  if x["departmentId"] == e["departmentId"] and x["salary"] > e["salary"]}
        rank = len(higher) + 1
        if rank <= 3 and e["departmentId"] in dept_names:
            result.append({"Department": dept_names[e["departmentId"]], "Employee": e["name"], "Salary": e["salary"]})
    return result`

// SQL line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 4, 5: 4, 6: 4, 7: 5, 8: 5, 9: 5, 10: 6, 11: 4, 12: 4, 13: 9, 14: 8, 15: 8, 16: 8, 17: 7, 18: 7, 19: 7, 20: 7 }
