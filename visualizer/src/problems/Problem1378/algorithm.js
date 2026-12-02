// Walkthrough of the query stages on invented sample rows. The sample tables are invented.
const SQL_TEXT = `SELECT u.unique_id, e.name
FROM Employees AS e
LEFT JOIN EmployeeUNI AS u ON u.id = e.id`

export const sql = SQL_TEXT
export const code = SQL_TEXT.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `import pandas as pd

def replace_ids(employees, employee_uni):
    joined = employees.merge(employee_uni, on="id", how="left")
    return joined[["unique_id", "name"]]
`

export const phases = [
  { id: 'load', label: 'Employees', description: 'Read the employee rows.' },
  { id: 'lookup', label: 'Lookup', description: 'Find each employee in the identifier table.' },
  { id: 'done', label: 'Result', description: 'Show the rows the query returns.' },
]

export const sample = {
  Employees: [
    { id: 4, name: 'Rosa' },
    { id: 8, name: 'Tariq' },
    { id: 15, name: 'Ines' },
    { id: 62, name: 'Oskar' },
    { id: 9, name: 'Pauline' },
  ],
  EmployeeUNI: [
    { id: 9, unique_id: 4 },
    { id: 15, unique_id: 6 },
    { id: 62, unique_id: 7 },
  ],
}

export const examples = [
  { label: 'Five employees', input: JSON.stringify(sample) },
  { label: "Single employee, no mapping", input: "{\"Employees\":[{\"id\":1,\"name\":\"Ada\"}],\"EmployeeUNI\":[]}" },
  { label: "Every employee mapped", input: "{\"Employees\":[{\"id\":3,\"name\":\"Bea\"},{\"id\":5,\"name\":\"Cal\"}],\"EmployeeUNI\":[{\"id\":5,\"unique_id\":2},{\"id\":3,\"unique_id\":1}]}" },
  { label: "Twelve employees, half mapped", input: "{\"Employees\":[{\"id\":1,\"name\":\"Nia\"},{\"id\":2,\"name\":\"Omar\"},{\"id\":3,\"name\":\"Kai\"},{\"id\":4,\"name\":\"Lena\"},{\"id\":5,\"name\":\"Ravi\"},{\"id\":6,\"name\":\"Sana\"},{\"id\":7,\"name\":\"Theo\"},{\"id\":8,\"name\":\"Uma\"},{\"id\":9,\"name\":\"Vik\"},{\"id\":10,\"name\":\"Wren\"},{\"id\":11,\"name\":\"Xan\"},{\"id\":12,\"name\":\"Yara\"}],\"EmployeeUNI\":[{\"id\":2,\"unique_id\":50},{\"id\":4,\"unique_id\":51},{\"id\":6,\"unique_id\":52},{\"id\":8,\"unique_id\":53},{\"id\":10,\"unique_id\":54},{\"id\":12,\"unique_id\":55}]}" },
  { label: "Long run: twelve employees", input: "{\"Employees\":[{\"id\":77,\"name\":\"Nia\"},{\"id\":27,\"name\":\"Omar\"},{\"id\":35,\"name\":\"Kai\"},{\"id\":67,\"name\":\"Lena\"},{\"id\":96,\"name\":\"Ravi\"},{\"id\":31,\"name\":\"Sana\"},{\"id\":10,\"name\":\"Theo\"},{\"id\":52,\"name\":\"Uma\"},{\"id\":74,\"name\":\"Vik\"},{\"id\":4,\"name\":\"Wren\"},{\"id\":41,\"name\":\"Xan\"},{\"id\":73,\"name\":\"Yara\"}],\"EmployeeUNI\":[{\"id\":77,\"unique_id\":100},{\"id\":35,\"unique_id\":107},{\"id\":96,\"unique_id\":114},{\"id\":10,\"unique_id\":121},{\"id\":74,\"unique_id\":128},{\"id\":41,\"unique_id\":135}]}" },
]
export const inputLabel = 'Object with Employees and EmployeeUNI lists'
export const complexity = 'O(e + u) with a hash lookup on employee id. The visualization caps each table at 12 rows.'
export const reasoning = [
  'The query starts from Employees so that nobody is dropped.',
  'A left join attaches the identifier when one exists. When no mapping exists, the identifier column is empty.',
]

const L = key => {
  const index = code.findIndex(line => line.text.includes(key))
  if (index < 0) throw new Error(`No SQL line contains "${key}".`)
  return index + 1
}
const P = key => {
  const index = python.split('\n').findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`No Python line contains "${key}".`)
  return index + 1
}

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Array.isArray(input.Employees) || !Array.isArray(input.EmployeeUNI)) throw new Error('Use an object with Employees and EmployeeUNI lists.')
  if (input.Employees.length > 12 || input.EmployeeUNI.length > 12) throw new Error('Keep each table to 12 rows.')
  for (const row of [...input.Employees, ...input.EmployeeUNI]) {
    if (!Number.isInteger(row.id)) throw new Error('Each row needs an integer id.')
  }
  for (const row of input.EmployeeUNI) {
    if (!Number.isInteger(row.unique_id)) throw new Error('Each mapping needs an integer unique_id.')
  }
  return { Employees: input.Employees, EmployeeUNI: input.EmployeeUNI }
}

export function buildTrace({ Employees, EmployeeUNI }) {
  const frames = []
  const push = (phase, sqlKey, pyKey, message, caption, columns, rows, why) => frames.push({
    phase, activeLine: L(sqlKey), pythonLine: P(pyKey), message, why, compare: null,
    view: { caption, columns, rows: rows.map(row => ({ ...row })) },
  })
  push('load', 'FROM Employees', 'def replace_ids', `Read ${Employees.length} employees.`, 'Employees', ['id', 'name'], Employees,
    'The query starts from Employees, so every employee row is a candidate for the output before any mapping is looked at.')
  const lookup = new Map(EmployeeUNI.map(row => [row.id, row.unique_id]))
  const joined = Employees.map(employee => ({
    unique_id: lookup.has(employee.id) ? lookup.get(employee.id) : null,
    name: employee.name,
  }))
  push('lookup', 'LEFT JOIN EmployeeUNI', 'joined = employees.merge', 'Attach each identifier, or leave it empty when no mapping exists.', 'Joined', ['unique_id', 'name'], joined,
    'The left join looks up each employee id in the mapping table. An employee with no mapping still stays in the result, with an empty identifier.')
  const result = joined
  push('done', 'SELECT u.unique_id', 'return joined', `Return ${result.length} rows.`, 'Result', ['unique_id', 'name'], result,
    'Every employee has been joined, so the selected columns of the joined rows are the answer.')
  return { input: { Employees, EmployeeUNI }, result, frames }
}
