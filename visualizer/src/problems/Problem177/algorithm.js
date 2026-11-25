// Nth highest distinct salary: keep the n largest distinct salaries seen so far, in descending order.
// A salary already in the list is skipped (ranks are among distinct values). Teaching input is a JSON
// object { employees: [...], n }. Only integer salaries and integer n >= 1 are checked here; the
// official bounds for n were not verified against the statement archive (unverified).

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty list of distinct top salaries, at most n long.' },
  { id: 'scan', label: 'Read salary', description: 'Read the next employee salary.' },
  { id: 'duplicate', label: 'Already ranked', description: 'This salary is already in the list, so it cannot add a new rank.' },
  { id: 'insert', label: 'Insert', description: 'Add the salary and keep the list sorted from highest to lowest.' },
  { id: 'trim', label: 'Trim to n', description: 'More than n distinct values are kept, so the smallest one is dropped.' },
  { id: 'done', label: 'Answer', description: 'If the list holds n values, its last entry is the nth highest distinct salary; otherwise the answer is null.' },
]

export function parseInput(text) {
  let table
  try {
    table = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with employees and n.')
  }
  if (!table || typeof table !== 'object' || !Array.isArray(table.employees)) {
    throw new Error('Enter a JSON object with employees and n.')
  }
  if (!Number.isInteger(table.n) || table.n < 1) throw new Error('n must be an integer of at least 1.')
  table.employees.forEach((row, index) => {
    if (!Number.isInteger(row?.salary)) throw new Error(`employees row ${index} needs an integer salary.`)
  })
  return { employees: table.employees, n: table.n }
}

export function buildTrace({ employees, n }) {
  const frames = []
  let top = []
  const snap = (fields) => frames.push({ top: [...top], n, ...fields })

  snap({ phase: 'init', activeLine: 2, index: null, salary: null, dropped: null,
    message: `Start with no ranks. We keep at most ${n} distinct salaries.` })

  employees.forEach((row, index) => {
    const s = row.salary
    snap({ phase: 'scan', activeLine: 4, index, salary: s, dropped: null,
      message: `Read salary ${s} (employee ${row.id ?? index + 1}).` })
    if (top.includes(s)) {
      snap({ phase: 'duplicate', activeLine: 5, index, salary: s, dropped: null,
        message: `${s} is already ranked, so it adds nothing.` })
      return
    }
    top = [...top, s].sort((a, b) => b - a)
    snap({ phase: 'insert', activeLine: 6, index, salary: s, dropped: null,
      message: `Insert ${s} in descending order: [${top.join(', ')}].` })
    if (top.length > n) {
      const dropped = top[top.length - 1]
      top = top.slice(0, -1)
      snap({ phase: 'trim', activeLine: 7, index, salary: s, dropped,
        message: `${n + 1} distinct values are kept, but only ${n} are needed: drop ${dropped}.` })
    }
  })

  const result = top.length === n ? top[n - 1] : null
  snap({ phase: 'done', activeLine: 8, index: null, salary: null, dropped: null,
    message: result === null ? `Only ${top.length} distinct salaries exist, fewer than ${n}, so the answer is null.`
      : `The ${n}th highest distinct salary is ${result}.` })
  return { input: { employees, n }, result, frames }
}

export const code = [
  'FUNCTION nthHighestSalary(employees, n)',
  '  top ← empty list (distinct, kept descending, at most n items)',
  '  FOR EACH row IN employees',
  '    s ← row.salary',
  '    IF s is already in top THEN skip to next row',
  '    ADD s TO top, then SORT top descending',
  '    IF length(top) > n THEN REMOVE last item',
  '  RETURN top[n-1] IF length(top) = n ELSE NULL',
]

export const python = `def nth_highest_salary(employees, n):
    top = []
    for row in employees:
        s = row['salary']
        if s in top: continue
        top.append(s); top.sort(reverse=True)
        if len(top) > n: top.pop()
    return top[n - 1] if len(top) == n else None`

// Python line numbers match the pseudocode one-for-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
