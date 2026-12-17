const DATE = /^\d{4}-\d{2}-\d{2}$/
const COLUMNS = ['id', 'visit_date', 'people']

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(Array.isArray(input.stadium) && input.stadium.length <= 60, 'Stadium must contain at most 60 records.')
  for (const row of input.stadium) {
    need(row && typeof row === 'object' && COLUMNS.every(k => k in row), 'Stadium needs id, visit_date, people.')
    need(Number.isInteger(row.id) && row.id >= 1 && row.id <= 1000000, 'IDs must be positive integers.')
    need(Number.isInteger(row.people) && row.people >= 0 && row.people <= 1000000, 'people must be a nonnegative integer.')
    need(typeof row.visit_date === 'string' && DATE.test(row.visit_date) && !Number.isNaN(Date.parse(`${row.visit_date}T00:00:00Z`)), 'Use real YYYY-MM-DD dates.')
  }
  need(new Set(input.stadium.map(r => r.id)).size === input.stadium.length, 'Stadium IDs must be unique.')
  const sorted = [...input.stadium].sort((a, b) => a.id - b.id)
  need(sorted.every((r, i) => !i || r.visit_date > sorted[i - 1].visit_date), 'Visit dates must be unique and increase with visit IDs.')
  return input
}

export function buildTrace(input) {
  const rows = [...input.stadium].sort((a, b) => a.id - b.id)
  const sequence = rows.map(r => `#${r.id} · ${r.people}`)
  const marks = {}
  const kept = []
  const frames = []
  let run = [] // positions in rows
  const snap = (phase, message, activeLine, extra = {}) => frames.push({
    sequence, index: -1, marks: { ...marks }, metrics: {}, resultRecords: { label: 'Result so far', columns: COLUMNS, rows: kept.map(r => ({ ...r })) },
    ...extra, message, phase, activeLine,
  })
  const runTable = () => run.map(p => [rows[p].id, rows[p].visit_date, rows[p].people])
  const flush = (i, why) => {
    if (!run.length) return
    const keep = run.length >= 3
    const first = run[0], last = run[run.length - 1]
    for (const p of run) { marks[p] = keep ? 'kept' : 'too short'; if (keep) kept.push(rows[p]) }
    snap('update', keep
      ? `${why} The run #${rows[first].id}..#${rows[last].id} has ${run.length} busy visits, so every record in it is kept.`
      : `${why} The run #${rows[first].id}..#${rows[last].id} has only ${run.length} busy visit${run.length === 1 ? '' : 's'}, below the three needed, so it is dropped.`,
    keep ? 8 : 7, { index: i, window: [first, last], table: runTable(), tableHeaders: ['Run ID', 'Visit date', 'People'], tableCaption: 'Completed run', metrics: { runLength: run.length, needed: 3, keep } })
    run = []
  }
  snap('start', 'Each cell shows visit ID and attendance. A qualifying run is three or more consecutive visit IDs that all have at least 100 people.', 1)
  rows.forEach((row, i) => {
    if (row.people < 100) {
      marks[i] = 'under 100'
      if (run.length) flush(i, `Visit #${row.id} has ${row.people} people, which breaks the run.`)
      else snap('inspect', `Visit #${row.id} has ${row.people} people, below 100, so it cannot be part of any run.`, 4, { index: i, metrics: { people: row.people, busy: false } })
      return
    }
    if (run.length && row.id !== rows[run[run.length - 1]].id + 1) flush(i, `ID #${row.id} does not follow #${rows[run[run.length - 1]].id}, so an ID gap ends the run.`)
    run.push(i)
    marks[i] = `run ${run.length}`
    snap('inspect', `Visit #${row.id} is busy (${row.people}) and its ID continues the run, which now has ${run.length}.`, 6, {
      index: i, window: [run[0], i], table: runTable(), tableHeaders: ['Run ID', 'Visit date', 'People'], tableCaption: 'Current run', metrics: { runLength: run.length, needed: 3 },
    })
  })
  flush(rows.length - 1, 'No more visits, so the final run is closed.')
  const result = [...kept].sort((a, b) => a.visit_date.localeCompare(b.visit_date)).map(r => ({ ...r }))
  frames.push({
    sequence, index: -1, marks: { ...marks }, metrics: { keptVisits: result.length },
    resultRecords: { label: 'Result', columns: COLUMNS, rows: result }, result, message: `${result.length} visit${result.length === 1 ? '' : 's'} belong to a qualifying run, listed by visit date.`, phase: 'done', activeLine: 9,
  })
  return { input, result, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Return visits belonging to a run of at least three consecutive IDs with attendance of at least 100."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "First remove low-attendance visits, then split the remaining sorted IDs wherever a gap appears. Calendar-day gaps do not matter: only consecutive visit IDs form a qualifying run."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "First remove low-attendance visits, then split the remaining sorted IDs wherever a gap appears. Calendar-day gaps do not matter: only consecutive visit IDs form a qualifying run."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Return visits belonging to a run of at least three consecutive IDs with attendance of at least 100."
  }
]
export const code = [
  'rows = visits sorted by id',
  'run = []',
  'for each visit in order:',
  '    if people < 100: close the run',
  '    elif id is not run.last + 1: close the run',
  '    append the visit to the run',
  'close the run: drop it if shorter than 3',
  'close the run: keep it if it has 3 or more visits',
  'return kept visits ordered by visit date',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def busyVisits(stadium):\n    ordered = sorted((row for row in stadium if row['people'] >= 100), key=lambda row: row['id'])\n    answer, run = [], []\n    for row in ordered + [None]:\n        if run and (row is None or row['id'] != run[-1]['id'] + 1):\n            if len(run) >= 3:\n                answer.extend(run)  # step: run\n            run = []\n        if row is not None:\n            run.append(row)\n    return sorted(answer, key=lambda row: row['visit_date'])  # step: return"
