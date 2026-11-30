// Second highest distinct salary in one pass: keep the best and second-best distinct values seen so far.
// The SQL answer is the same idea written declaratively; a plain SQL form is in the Python comment.
// Teaching input is a JSON object { employees: [...] }. Salary bounds and the id key were not verified
// against the official schema here (unverified); only integer salaries are checked.

export const phases = [
  { id: 'init', label: 'Start', description: 'Both slots start empty: no highest and no second highest salary yet.' },
  { id: 'scan', label: 'Read salary', description: 'Read the next employee salary and compare it with the two slots.' },
  { id: 'first', label: 'New highest', description: 'A larger salary moves the old highest into the second slot.' },
  { id: 'second', label: 'New second', description: 'A salary below the highest that beats the second slot takes that slot.' },
  { id: 'skip', label: 'No change', description: 'Equal or smaller salaries cannot change the answer, so both slots stay the same.' },
  { id: 'done', label: 'Answer', description: 'The second slot holds the second highest distinct salary, or null when none exists.' },
]

export function parseInput(text) {
  let table
  try {
    table = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with an employees array.')
  }
  if (!table || typeof table !== 'object' || !Array.isArray(table.employees)) {
    throw new Error('Enter a JSON object with an employees array.')
  }
  table.employees.forEach((row, index) => {
    if (!Number.isInteger(row?.salary)) throw new Error(`employees row ${index} needs an integer salary.`)
  })
  return { employees: table.employees }
}

export function buildTrace({ employees }) {
  const frames = []
  let first = null
  let second = null
  const snap = (fields) => frames.push({ first, second, compare: null, ...fields })

  snap({ phase: 'init', activeLine: 3, index: null, salary: null,
    why: 'We read each salary and repeat that step until every employee is read, keeping two slots as we go. Both slots start empty, so the first salary fills the highest slot.',
    message: 'Both slots are empty: no highest and no second highest salary yet.' })

  employees.forEach((row, index) => {
    const s = row.salary
    snap({ phase: 'scan', activeLine: 5, index, salary: s,
      why: `Salary ${s} is compared with the highest ${first ?? 'none'} to see whether it changes the answer.`,
      message: `Read salary ${s} (employee ${row.id ?? index + 1}).`,
      compare: { left: { label: 'Salary', value: s }, right: { label: 'Highest', value: first ?? 'none' }, op: first === null || s > first ? '>' : '<=', verdict: first === null || s > first ? 'Above the highest, so it takes the top slot.' : 'Not above the highest, so check the second slot.' } })
    if (first === null || s > first) {
      const oldFirst = first
      second = oldFirst
      first = s
      snap({ phase: 'first', activeLine: 8, index, salary: s,
        why: oldFirst === null ? `${s} is the first salary, so it becomes the highest.` : `${s} is above ${oldFirst}, so ${oldFirst} moves down to the second slot and ${s} takes the top.`,
        message: oldFirst === null ? `First salary: highest is ${s}.`
          : `${s} is a new highest. The old highest ${oldFirst} becomes the second slot.` })
    } else if (s < first && (second === null || s > second)) {
      second = s
      snap({ phase: 'second', activeLine: 10, index, salary: s,
        why: `${s} is below the highest ${first} and above the second slot ${second ?? 'none'}, so it becomes the new second distinct salary.`,
        compare: { left: { label: 'Salary', value: s }, right: { label: 'Second', value: second ?? 'none' }, op: second === null || s > second ? '>' : '<=', verdict: 'Above the second slot, so it takes that slot.' },
        message: `${s} is below the highest ${first} and above the second slot, so it becomes the second slot.` })
    } else {
      const reason = s === first ? `${s} equals the highest, so duplicates do not count.`
        : `${s} is not above the second slot ${second}.`
      snap({ phase: 'skip', activeLine: 9, index, salary: s, why: s === first ? `${s} equals the highest, so it is a duplicate and both slots stay put.` : `${s} is not above the second slot ${second ?? 'none'}, so the second slot stays put.`, message: reason,
        compare: { left: { label: 'Salary', value: s }, right: { label: 'Second', value: second ?? 'none' }, op: s === first ? '=' : '<=', verdict: reason } })
    }
  })

  snap({ phase: 'done', activeLine: 11, index: null, salary: null,
    why: `The loop stops here because every salary has been read. The second slot is now final: ${second ?? 'null, since no second distinct salary exists'}.`,
    message: second === null ? 'No second distinct salary exists, so the answer is null.' : `Second highest distinct salary: ${second}.` })
  return { input: { employees }, result: second, frames }
}

export const code = [
  'FUNCTION secondHighest(employees)',
  '  first ← NULL',
  '  second ← NULL',
  '  FOR EACH row IN employees',
  '    s ← row.salary',
  '    IF first is NULL OR s > first THEN',
  '      second ← first',
  '      first ← s',
  '    ELSE IF s < first AND (second is NULL OR s > second) THEN',
  '      second ← s',
  '  RETURN second',
]

export const python = `def second_highest_salary(employees):
    first = None
    second = None
    for row in employees:
        s = row['salary']
        if first is None or s > first:
            second = first
            first = s
        elif s < first and (second is None or s > second):
            second = s
    return second
# Equivalent SQL for the same answer:
# SELECT (SELECT DISTINCT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 1) AS SecondHighestSalary`

// Python line numbers match the pseudocode one-for-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
