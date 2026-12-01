// Procedural emulation of a SQL query: sum tiv_2016 over rows whose tiv_2015 value is shared
// by another row AND whose (lat, lon) pair appears in exactly one row.
// Two GROUP BY passes build the counts; one filtered pass sums the matching rows.

export const phases = [
  { id: 'init', label: 'Start', description: 'Open the Insurance table and prepare an empty total.' },
  { id: 'shared_tiv', label: 'Group tiv_2015', description: 'Count rows per tiv_2015 value. A count above one means the value is shared.' },
  { id: 'unique_location', label: 'Group (lat, lon)', description: 'Count rows per coordinate pair. A count of exactly one means the location is unique.' },
  { id: 'check_row', label: 'Test row', description: 'Look up the row’s tiv_2015 count and its location count.' },
  { id: 'include', label: 'Include', description: 'Both conditions hold, so add this row’s tiv_2016 to the total.' },
  { id: 'exclude', label: 'Exclude', description: 'At least one condition fails, so the row adds nothing.' },
  { id: 'done', label: 'Complete', description: 'Return the total of the included rows.' },
]

// Input is a JSON array of {pid, tiv_2015, tiv_2016, lat, lon} objects.
// Official constraints were not verified against a local statement copy (unverified).
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of investment objects.')
  }
  if (!Array.isArray(rows)) throw new Error('Input must be a JSON array.')
  const fields = ['tiv_2015', 'tiv_2016', 'lat', 'lon']
  rows.forEach((row, i) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`Row ${i} must be an object.`)
    if (!Number.isInteger(row.pid)) throw new Error(`Row ${i}.pid must be an integer.`)
    for (const field of fields) {
      if (typeof row[field] !== 'number' || !Number.isFinite(row[field])) throw new Error(`Row ${i}.${field} must be a finite number.`)
    }
  })
  return rows.map(row => ({ pid: row.pid, tiv_2015: row.tiv_2015, tiv_2016: row.tiv_2016, lat: row.lat, lon: row.lon }))
}

export function buildTrace(rows) {
  const frames = []
  const statuses = rows.map(() => 'pending')
  const tivCounts = {}
  const locCounts = {}
  let total = 0
  const push = fields => frames.push({
    ...fields,
    statuses: [...statuses],
    tivCounts: { ...tivCounts },
    locCounts: { ...locCounts },
    total,
  })

  push({ phase: 'init', index: -1, activeLine: 2, why: 'We do one pass that counts tiv_2015 and location values, then one pass that adds tiv_2016 only for qualifying rows. The total starts at zero.', message: `Open Insurance with ${rows.length} rows. Total starts at 0.` })

  for (const row of rows) tivCounts[row.tiv_2015] = (tivCounts[row.tiv_2015] ?? 0) + 1
  const sharedValues = Object.keys(tivCounts).filter(k => tivCounts[k] > 1)
  push({ phase: 'shared_tiv', index: -1, activeLine: 5, why: 'A tiv_2015 value is shared only when it appears in more than one row, so every row is counted before any test.', message: `tiv_2015 values with more than one row: ${sharedValues.length ? sharedValues.join(', ') : 'none'}.` })

  for (const row of rows) {
    const key = `${row.lat},${row.lon}`
    locCounts[key] = (locCounts[key] ?? 0) + 1
  }
  const uniqueLocs = Object.keys(locCounts).filter(k => locCounts[k] === 1)
  push({ phase: 'unique_location', index: -1, activeLine: 9, why: 'A location is unique when its (lat, lon) pair appears in exactly one row, so the location counts are built first.', message: `Locations held by exactly one row: ${uniqueLocs.length}.` })

  rows.forEach((row, index) => {
    const key = `${row.lat},${row.lon}`
    const shared = tivCounts[row.tiv_2015] > 1
    const unique = locCounts[key] === 1
    statuses[index] = 'current'
    push({ phase: 'check_row', index, activeLine: 3,
      why: `Row PID ${row.pid} must pass two tests: its tiv_2015 must be shared and its location must be unique. The shared test is checked first.`, compare: { left: { label: 'Rows with this tiv_2015', value: tivCounts[row.tiv_2015] }, right: { label: 'Needed', value: 1 }, op: '>', verdict: shared ? 'More than one, so the shared test passes.' : 'Only one row, so the row fails the shared test.' }, message: `PID ${row.pid}: tiv_2015 ${row.tiv_2015} is ${shared ? 'shared' : 'not shared'}; location (${key}) is ${unique ? 'unique' : 'not unique'}.` })
    if (shared && unique) {
      total += row.tiv_2016
      statuses[index] = 'include'
      push({ phase: 'include', index, activeLine: 3, why: 'Both tests pass, so this row is one of the investments and its tiv_2016 is added to the total.', message: `Include PID ${row.pid}: add ${row.tiv_2016}, total ${total}.` })
    } else {
      statuses[index] = 'exclude'
      push({ phase: 'exclude', index, activeLine: 3, why: 'At least one test fails, so this row adds nothing and the total is unchanged.', message: `Exclude PID ${row.pid}; total stays ${total}.` })
    }
  })

  push({ phase: 'done', index: -1, activeLine: 1, why: 'The scan has reached the last row, so the loop stops here. The running total is the SUM of tiv_2016.', message: `Done. SUM(tiv_2016) = ${total}.` })
  return { input: rows, result: total, frames }
}

export const code = [
  'SELECT SUM(tiv_2016) AS tiv_2016',
  'FROM Insurance',
  'WHERE tiv_2015 IN (',
  '  SELECT tiv_2015 FROM Insurance',
  '  GROUP BY tiv_2015 HAVING COUNT(*) > 1',
  ')',
  'AND (lat, lon) IN (',
  '  SELECT lat, lon FROM Insurance',
  '  GROUP BY lat, lon HAVING COUNT(*) = 1',
  ');',
]

export const python = `from collections import Counter

def investments_2016(insurance):
    tiv_counts = Counter(row["tiv_2015"] for row in insurance)
    location_counts = Counter((row["lat"], row["lon"]) for row in insurance)
    total = 0
    for row in insurance:
        shared = tiv_counts[row["tiv_2015"]] > 1
        unique = location_counts[(row["lat"], row["lon"])] == 1
        if shared and unique:
            total += row["tiv_2016"]
    return total`

// Pseudocode line -> Python line. Line 1 is the final result; line 2 starts the scan.
export const pythonLineMap = { 1: 12, 2: 3, 3: 10, 5: 4, 9: 5 }
