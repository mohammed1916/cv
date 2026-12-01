// SQL emulation: partition rows by company, rank each partition by (salary, id), count each partition,
// then keep the rows whose rank lies in [cnt / 2, cnt / 2 + 1] using real (decimal) division.
// This is a procedural emulation of the query, not a SQL engine.
export const VISUAL_MAX_ROWS = 30

export const phases = [
  { id: 'init', label: 'Load rows', description: 'The Employee table is read one row at a time.' },
  { id: 'partition', label: 'Partition', description: 'PARTITION BY company: place the row in its company group.' },
  { id: 'rank', label: 'Rank (ROW_NUMBER)', description: 'ORDER BY salary, id inside each group gives every row a position rn starting at 1.' },
  { id: 'count', label: 'Count (COUNT)', description: 'COUNT(*) OVER (PARTITION BY company) gives the group size cnt.' },
  { id: 'bounds', label: 'Median bounds', description: 'The median positions are cnt / 2 and cnt / 2 + 1 with decimal division.' },
  { id: 'test_row', label: 'Test row', description: 'Check whether this row satisfies rn >= cnt / 2 and rn <= cnt / 2 + 1.' },
  { id: 'keep', label: 'Keep', description: 'The row is a median row, so it appears in the output.' },
  { id: 'drop', label: 'Drop', description: 'The row is not in the median positions, so it is filtered out.' },
  { id: 'done', label: 'Order output', description: 'ORDER BY company, salary: return the kept rows.' },
]

// Input: one row per line as id,company,salary. Each row is one employee.
// Visual limit: at most 30 rows. Official constraints are not verified against local-reference
// (no raw statement for this problem was found), so the salary and company rules here are a local choice.
export function parseInput(text) {
  const lines = String(text ?? '').split('\n').map(line => line.trim()).filter(line => line.length > 0)
  if (lines.length === 0) throw new Error('Enter at least one row as id,company,salary.')
  if (lines.length > VISUAL_MAX_ROWS) throw new Error(`Visual limit: at most ${VISUAL_MAX_ROWS} rows.`)
  const ids = new Set()
  return lines.map((line, index) => {
    const parts = line.split(',').map(part => part.trim())
    if (parts.length !== 3) throw new Error(`Row ${index + 1} must have three comma-separated fields: id,company,salary.`)
    const [idText, company, salaryText] = parts
    if (!/^\d+$/.test(idText)) throw new Error(`Row ${index + 1}: id must be a non-negative integer.`)
    if (!company) throw new Error(`Row ${index + 1}: company cannot be empty.`)
    if (!/^-?\d+$/.test(salaryText)) throw new Error(`Row ${index + 1}: salary must be an integer.`)
    const id = Number(idText)
    if (ids.has(id)) throw new Error(`Row ${index + 1}: id ${id} is repeated.`)
    ids.add(id)
    return { id, company, salary: Number(salaryText) }
  })
}

const byRank = (a, b) => (a.salary - b.salary) || (a.id - b.id)

export function buildTrace(rows) {
  const frames = []
  const groups = {}
  const counts = {}
  const bounds = {}
  let kept = []
  const snapshot = () => ({
    groups: Object.fromEntries(Object.entries(groups).map(([c, members]) => [c, members.map(m => ({ ...m }))])),
    counts: { ...counts },
    bounds: { ...bounds },
    kept: kept.map(row => ({ ...row })),
  })
  const push = fields => frames.push({ current: null, why: null, compare: null, ...snapshot(), ...fields })

  push({ phase: 'init', activeLine: 5,
    why: `We put each employee row into its company group, then keep only the median rows of each group, and repeat that check until every row has been tested. Here the table has ${rows.length} rows and no group exists yet.`,
    message: `Employee has ${rows.length} rows.` })

  for (const row of rows) {
    groups[row.company] = groups[row.company] ?? []
    groups[row.company].push({ id: row.id, salary: row.salary, rn: null })
    push({ phase: 'partition', activeLine: 5, current: { id: row.id, company: row.company, rn: null, cnt: null, keep: null },
      why: `PARTITION BY company puts row ${row.id} into the ${row.company} group. Its salary ${row.salary} is not compared yet, because the position comes later.`,
      message: `Row ${row.id} (${row.salary}) joins the ${row.company} group.` })
  }

  for (const company of Object.keys(groups)) {
    groups[company].sort(byRank)
    groups[company].forEach((member, index) => { member.rn = index + 1 })
    push({ phase: 'rank', activeLine: 3,
      why: `Within ${company}, rows are ordered by salary and then id, so the lowest salary gets rn 1. The group has ${groups[company].length} rows, so the largest rn is ${groups[company].length}.`,
      message: `${company}: ORDER BY salary, id gives rn 1 to ${groups[company].length}.` })
  }

  for (const company of Object.keys(groups)) {
    counts[company] = groups[company].length
    push({ phase: 'count', activeLine: 4,
      why: `COUNT(*) over the ${company} group gives cnt = ${counts[company]}. The median positions depend on this size.`,
      message: `${company}: cnt = ${counts[company]}.` })
  }

  for (const company of Object.keys(groups)) {
    const cnt = counts[company]
    bounds[company] = { lo: cnt / 2, hi: cnt / 2 + 1 }
    push({ phase: 'bounds', activeLine: 9,
      why: `With cnt = ${cnt}, the median positions are cnt / 2 = ${cnt / 2} and cnt / 2 + 1 = ${cnt / 2 + 1}. Decimal division keeps the half position, so an even group keeps two rows.`,
      message: `${company}: keep rn from ${cnt / 2} to ${cnt / 2 + 1} (decimal division).` })
  }

  for (const company of Object.keys(groups)) {
    for (const member of groups[company]) {
      const cnt = counts[company]
      const keep = member.rn >= cnt / 2 && member.rn <= cnt / 2 + 1
      const current = { id: member.id, company, rn: member.rn, cnt, keep }
      const compare = { left: { label: 'Row position rn', value: member.rn }, right: { label: 'Lower median position', value: cnt / 2 }, op: member.rn >= cnt / 2 ? '>=' : '<', verdict: member.rn >= cnt / 2 ? 'Not below the lower median, so the upper bound is checked next.' : 'Below the lower median, so the row is dropped.' }
      push({ phase: 'test_row', activeLine: 9, current, compare,
        why: `Row ${member.id} has rn ${member.rn} in ${company}. The WHERE clause needs rn >= ${cnt / 2} and rn <= ${cnt / 2 + 1}, so both sides must hold.`,
        message: `${company} row ${member.id}: rn ${member.rn} ${keep ? 'is' : 'is not'} in [${cnt / 2}, ${cnt / 2 + 1}].` })
      if (keep) {
        kept = [...kept, { id: member.id, company, salary: member.salary }]
        push({ phase: 'keep', activeLine: 7, current, compare: null,
          why: `Both bounds hold for row ${member.id}, so the WHERE clause keeps it in the output.`,
          message: `Keep row ${member.id}.` })
      } else {
        push({ phase: 'drop', activeLine: 9, current, compare: null,
          why: `Row ${member.id} fails a bound at rn ${member.rn}, so the WHERE clause removes it.`,
          message: `Drop row ${member.id}.` })
      }
    }
  }

  const result = [...kept].sort((a, b) => (a.company < b.company ? -1 : a.company > b.company ? 1 : 0) || (a.salary - b.salary) || (a.id - b.id))
  push({ phase: 'done', activeLine: 10, current: null, kept: result,
    why: `The loop stops here because every row in every company has been tested. ORDER BY company, salary now sorts the ${result.length} kept row(s).`,
    message: `Done: ${result.length} median row(s).` })
  return { input: rows, result, frames }
}

export const code = [
  'WITH ranked AS (',
  '  SELECT id, company, salary,',
  '    ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary, id) AS rn,',
  '    COUNT(*) OVER (PARTITION BY company) AS cnt',
  '  FROM Employee',
  ')',
  'SELECT id, company, salary',
  'FROM ranked',
  'WHERE rn >= cnt / 2 AND rn <= cnt / 2 + 1',
  'ORDER BY company, salary;',
]

export const python = `from collections import defaultdict

def median_employee_salary(rows):
    groups = defaultdict(list)
    for emp_id, company, salary in rows:
        groups[company].append((salary, emp_id))
    result = []
    for company, members in groups.items():
        members.sort()
        cnt = len(members)
        for rn, (salary, emp_id) in enumerate(members, start=1):
            if rn * 2 >= cnt and rn * 2 <= cnt + 2:
                result.append((emp_id, company, salary))
    return sorted(result, key=lambda row: (row[1], row[2]))`

// SQL line -> Python line. "rn * 2 >= cnt" and "rn * 2 <= cnt + 2" are the integer-safe form of rn >= cnt / 2 and rn <= cnt / 2 + 1.
export const pythonLineMap = { 1: 3, 2: 4, 3: 9, 4: 10, 5: 5, 6: 6, 7: 13, 8: 8, 9: 12, 10: 14 }
