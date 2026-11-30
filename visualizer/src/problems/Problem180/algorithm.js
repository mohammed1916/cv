// Consecutive Numbers: report each value that appears in at least three rows in a row (by id).
// Models: rows sorted by id; a run continues only when the next id is exactly one more and the num matches.
// Assumption: "consecutive" means adjacent ids (id + 1). Not verified against the official page (see local draft).

export const phases = [
  { id: 'init', label: 'Start', description: 'Order the log rows by id. No run has started yet.' },
  { id: 'scan', label: 'Scan run', description: 'Extend the current run when this row has the same num and the next id; otherwise start a new run.' },
  { id: 'hit', label: 'Run of three', description: 'The run reached three rows, so this num is an answer.' },
  { id: 'done', label: 'Complete', description: 'Return every qualifying num once, in ascending order.' },
]

// Input is a JSON array of { id, num } rows. id is the primary key, so it must be unique.
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of { id, num } rows.')
  }
  if (!Array.isArray(rows)) throw new Error('Enter a JSON array of { id, num } rows.')
  const ids = new Set()
  for (const row of rows) {
    if (!row || !Number.isInteger(row.id)) throw new Error('Every row needs an integer id.')
    if (ids.has(row.id)) throw new Error(`id ${row.id} appears twice, but id is the primary key.`)
    ids.add(row.id)
    if (!Number.isInteger(row.num)) throw new Error(`Row ${row.id} needs an integer num.`)
  }
  return rows.map(row => ({ id: row.id, num: row.num }))
}

export function buildTrace(rows) {
  const frames = []
  const ordered = [...rows].sort((a, b) => a.id - b.id)
  const answers = []
  let run = 0
  let previous = null
  const push = fields => frames.push({
    ordered: ordered.map(row => ({ ...row })),
    current: null,
    run,
    previous: previous ? { ...previous } : null,
    answers: [...answers],
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: `We walk the rows in id order and repeat one step: extend the run or restart it, until the last row is checked. Sorting by id puts neighbours side by side, so one pass can see every run. We start with ${ordered.length} rows and no run.`, compare: null, message: `Ordered ${ordered.length} rows by id.` })

  for (const row of ordered) {
    const continues = previous !== null && row.id === previous.id + 1 && row.num === previous.num
    run = continues ? run + 1 : 1
    const step = previous === null ? null : row.id - previous.id
    const compare = step === null ? null : {
      left: { label: 'Id step', value: step }, right: { label: 'Needed step', value: 1 },
      op: step === 1 ? '=' : '≠',
      verdict: step !== 1 ? 'Gap in ids, so the run restarts.' : continues ? `Same num ${row.num}, so the run grows.` : `Num ${row.num} differs from ${previous.num}, so the run restarts.`,
    }
    push({ phase: 'scan', activeLine: continues ? 5 : 6, current: row.id, compare,
      why: previous === null
        ? `Id ${row.id} is the first row, so there is nothing before it to continue. A run of 1 starts with num ${row.num}.`
        : continues
          ? `Id ${row.id} follows id ${previous.id} and both hold num ${row.num}, so the run grows to ${run}.`
          : step !== 1
            ? `Id ${row.id} jumps ${step} past id ${previous.id}, so rows are not consecutive. The run restarts at 1 for num ${row.num}.`
            : `Id ${row.id} follows id ${previous.id}, but the num changes from ${previous.num} to ${row.num}. The run restarts at 1.`,
      message: continues
      ? `Id ${row.id} repeats num ${row.num} right after id ${previous.id}: run is ${run}.`
      : `Id ${row.id} (num ${row.num}) starts a new run.` })
    if (run >= 3 && !answers.includes(row.num)) answers.push(row.num)
    if (run >= 3) push({ phase: 'hit', activeLine: 7, current: row.id,
      compare: { left: { label: 'Run length', value: run }, right: { label: 'Threshold', value: 3 }, op: '>=', verdict: 'Three in a row, so this num is an answer.' },
      why: `The run for num ${row.num} has reached ${run} rows in a row, so ${row.num} belongs in the answers. Repeats of the same num do not add it twice.`,
      message: `Run of ${run} for num ${row.num}: record ${row.num}.` })
    previous = row
  }

  const result = [...answers].sort((a, b) => a - b)
  push({ phase: 'done', activeLine: 9, current: null, answers: result, compare: null,
    why: `The loop stops here because every row in id order has been checked. The answers are the nums that reached a run of three: ${result.length ? result.join(', ') : 'none'}.`,
    message: result.length ? `Done: ${result.join(', ')}.` : 'Done: no value appears three times in a row.' })
  return { input: rows, result, frames }
}

export const code = [
  'FUNCTION consecutiveNumbers(logs)',
  '  byId ← logs sorted by id ascending',
  '  result ← empty set; run ← 0; previous ← none',
  '  FOR EACH row IN byId',
  '    IF previous exists AND row.id = previous.id + 1 AND row.num = previous.num THEN run ← run + 1',
  '    ELSE run ← 1',
  '    IF run ≥ 3 THEN ADD row.num TO result',
  '    previous ← row',
  '  RETURN result sorted ascending',
]

export const python = `def consecutive_numbers(logs):
    result = set()
    run = 0
    previous = None
    for row in sorted(logs, key=lambda r: r['id']):
        if previous is not None and row['id'] == previous['id'] + 1 and row['num'] == previous['num']:
            run += 1
        else:
            run = 1
        if run >= 3:
            result.add(row['num'])
        previous = row
    return sorted(result)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 5, 3: 2, 4: 5, 5: 6, 6: 9, 7: 10, 8: 12, 9: 13 }
