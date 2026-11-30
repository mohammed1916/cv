// SQL task (emulated): list ids of days whose temperature is higher than the previous calendar day.
// "Previous day" means the date exactly one day earlier, not the previous stored row.
// The SQL text is NOT executed by the visual. The Python test checks an equivalent SELECT in sqlite.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with the Weather table.' },
  { id: 'index', label: 'Index by date', description: 'Map each recorded date to its row so the previous day can be found directly.' },
  { id: 'scan', label: 'Pick day', description: 'Take the next row w and compute the date one day before it.' },
  { id: 'check', label: 'Compare', description: 'If that previous date exists, compare its temperature with w.' },
  { id: 'add', label: 'Add id', description: 'w is warmer than the previous calendar day, so its id goes in the answer.' },
  { id: 'done', label: 'Complete', description: 'Return the collected ids in ascending order.' },
]

export const VISUAL_ROW_LIMIT = 12
const DAY_MS = 24 * 60 * 60 * 1000

// Assumed (unverified against the raw statement): unique dates, integer ids and temperatures, YYYY-MM-DD dates.
export function parseInput(text) {
  let rows
  try {
    rows = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Input must be a JSON array of rows with "id", "recordDate" and "temperature".')
  }
  if (!Array.isArray(rows)) throw new Error('Input must be a JSON array of rows.')
  if (rows.length > VISUAL_ROW_LIMIT) throw new Error(`The visual shows at most ${VISUAL_ROW_LIMIT} rows.`)
  const dates = new Set()
  for (const row of rows) {
    if (!Number.isInteger(row?.id)) throw new Error('Every row needs an integer "id".')
    if (!/^\d{4}-\d{2}-\d{2}$/.test(row.recordDate ?? '') || Number.isNaN(Date.parse(`${row.recordDate}T00:00:00Z`))) {
      throw new Error(`Date "${row.recordDate}" must be YYYY-MM-DD.`)
    }
    if (!Number.isInteger(row.temperature)) throw new Error('Every row needs an integer "temperature".')
    if (dates.has(row.recordDate)) throw new Error(`Duplicate date ${row.recordDate}; dates must be unique (assumed).`)
    dates.add(row.recordDate)
  }
  return rows.map(row => ({ id: row.id, recordDate: row.recordDate, temperature: row.temperature }))
}

function previousDay(dateText) {
  return new Date(Date.parse(`${dateText}T00:00:00Z`) - DAY_MS).toISOString().slice(0, 10)
}

export function buildTrace(rows) {
  const frames = []
  const indexed = new Map()
  const result = []
  const push = fields => frames.push({ w: null, yesterday: null, prev: null, matched: false, indexed: [...indexed.keys()], result: [...result], activeLine: 1, ...fields })

  push({ phase: 'init', why: `We do this step and repeat it until every row has been checked against the day before it. Here the table holds ${rows.length} row${rows.length === 1 ? '' : 's'} and the date index is still empty.`, compare: null, message: `${rows.length} row${rows.length === 1 ? '' : 's'} in Weather.` })
  for (const row of rows) {
    indexed.set(row.recordDate, row)
    push({ phase: 'index', w: row.id, activeLine: 1, why: `Store row ${row.id} under its date ${row.recordDate}, so a later lookup for that exact date finds this row directly.`, compare: null, message: `Index ${row.recordDate} → row ${row.id}.` })
  }

  for (const w of rows) {
    const yesterday = previousDay(w.recordDate)
    push({ phase: 'scan', w: w.id, yesterday, activeLine: 3, why: `Row ${w.id} is dated ${w.recordDate}. The day before it is ${yesterday}, so that is the date to look up.`, compare: null, message: `Row ${w.id} (${w.recordDate}): the previous calendar day is ${yesterday}.` })
    const prev = indexed.get(yesterday) ?? null
    const matched = prev !== null && w.temperature > prev.temperature
    push({ phase: 'check', w: w.id, yesterday, prev: prev ? prev.id : null, matched, activeLine: 4,
      why: !prev ? `Look up ${yesterday} in the index. No row has that date, so there is nothing to compare row ${w.id} with and it is not counted.`
        : `Look up ${yesterday} in the index and find row ${prev.id}. Row ${w.id} counts only if its temperature is strictly higher.`,
      compare: prev ? {
        left: { label: `Row ${w.id} (${w.recordDate})`, value: w.temperature },
        right: { label: `Row ${prev.id} (${yesterday})`, value: prev.temperature },
        op: matched ? '>' : '<=',
        verdict: matched ? `Warmer than the previous day, so row ${w.id} is counted.` : `Not warmer than the previous day, so row ${w.id} is not counted.`,
      } : null,
      message: !prev ? `No row for ${yesterday}, so row ${w.id} is not counted.`
        : matched ? `${w.temperature} > ${prev.temperature}: warmer than ${yesterday}.`
          : `${w.temperature} is not higher than ${prev.temperature}.` })
    if (matched) {
      result.push(w.id)
      push({ phase: 'add', w: w.id, yesterday, prev: prev.id, matched: true, activeLine: 5, why: `The comparison held, so row ${w.id} joins the answer. The ids collected so far are [${result.join(', ')}].`, compare: null, message: `Add id ${w.id} to the answer.` })
    }
  }

  const sorted = [...result].sort((a, b) => a - b)
  push({ phase: 'done', w: null, yesterday: null, prev: null, matched: false, activeLine: 6, why: `The loop stops here because every one of the ${rows.length} rows has been checked. The answer is [${sorted.join(', ')}], sorted by id.`, compare: null, message: `Done. ${sorted.length} id${sorted.length === 1 ? '' : 's'} found.` })
  return { input: rows, result: sorted, frames }
}

export const code = [
  'by_date ← map each recordDate to its row',
  'FOR EACH row w IN Weather',
  '  yesterday ← recordDate(w) minus one day; find its row in by_date',
  '  IF a row for yesterday exists AND temperature(w) > temperature(that row) THEN',
  '    ADD id(w) TO result',
  'RETURN result sorted by id',
]

export const python = `from datetime import date, timedelta

def rising_temperature(rows):
    by_date = {date.fromisoformat(r['recordDate']): r for r in rows}
    result = []
    for w in rows:
        yesterday = date.fromisoformat(w['recordDate']) - timedelta(days=1)
        prev = by_date.get(yesterday)
        if prev is not None and w['temperature'] > prev['temperature']:
            result.append(w['id'])
    return sorted(result)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 4, 2: 6, 3: 7, 4: 9, 5: 10, 6: 11 }
