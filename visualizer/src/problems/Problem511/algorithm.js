// SQL problem, shown as a procedural emulation of
//   ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date) = 1
// The emulation groups rows by player, orders each group by date and keeps the first row.
// It is not a SQL engine; the test cross-checks it against SQLite's window function.

export const phases = [
  { id: 'group', label: 'Partition', description: 'Place each row into its player group, keeping input order inside the group.' },
  { id: 'order', label: 'Order by date', description: 'Sort one player group by event_date, earliest first.' },
  { id: 'pick', label: 'Keep row 1', description: 'The first row of the ordered group is the first login; keep its date.' },
  { id: 'done', label: 'Complete', description: 'Sort the kept rows by player_id and return them.' },
]

const DATE = /^\d{4}-\d{2}-\d{2}$/

// Visual limit: at most 12 rows so the table fits the canvas. Solver logic accepts any size.
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Activity must be a JSON array of rows.')
  }
  if (!Array.isArray(rows)) throw new Error('activity must be an array of rows.')
  if (rows.length > 12) throw new Error('Visual limit: use at most 12 rows.')
  const seen = new Set()
  rows.forEach((row, index) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`row ${index} must be an object.`)
    if (!Number.isInteger(row.player_id)) throw new Error(`row ${index} needs an integer player_id.`)
    if (typeof row.event_date !== 'string' || !DATE.test(row.event_date)) throw new Error(`row ${index} needs an event_date like 2025-03-12.`)
    const key = `${row.player_id}|${row.event_date}`
    if (seen.has(key)) throw new Error('Each (player_id, event_date) pair must be unique.')
    seen.add(key)
  })
  return rows.map(row => ({ player_id: row.player_id, device_id: row.device_id, event_date: row.event_date, games_played: row.games_played }))
}

export function buildTrace(rows) {
  const frames = []
  const groups = new Map() // player_id -> row indices in input order
  const kept = []
  const snapshotGroups = () => [...groups].map(([player, indices]) => ({ player, indices: [...indices] }))
  const push = fields => frames.push({ groups: snapshotGroups(), kept: kept.map(entry => ({ ...entry })), rowIndex: null, player: null, ordered: [], result: null, ...fields })

  push({ phase: 'group', activeLine: 2, why: `We do this step and repeat it for every row until each player has a group. Then each group is ordered by date and only its earliest row is kept. Here the groups start empty.`, message: `Start with ${rows.length} rows and no groups.` })
  rows.forEach((row, index) => {
    if (!groups.has(row.player_id)) groups.set(row.player_id, [])
    groups.get(row.player_id).push(index)
    push({ phase: 'group', activeLine: 4, rowIndex: index, why: `Row ${index} belongs to player ${row.player_id}. Appending it to that player's group keeps the input order inside the group.`, message: `Row ${index}: player ${row.player_id} on ${row.event_date} joins its group.` })
  })

  for (const [player, indices] of groups) {
    const ordered = [...indices].sort((a, b) => (rows[a].event_date < rows[b].event_date ? -1 : rows[a].event_date > rows[b].event_date ? 1 : a - b))
    push({ phase: 'order', activeLine: 7, player, ordered, why: `Sort player ${player}'s group by date so the earliest row comes first. ${ordered.length > 1 ? `Comparing the first two dates, ${rows[ordered[0]].event_date} comes before ${rows[ordered[1]].event_date}.` : 'The group has one row, so no comparison is needed.'}`, compare: ordered.length > 1 ? { left: { label: 'first date', value: rows[ordered[0]].event_date }, right: { label: 'next date', value: rows[ordered[1]].event_date }, op: '<=', verdict: 'Earlier date first, so the order is correct.' } : null, message: `Player ${player}: order by event_date, earliest first.` })
    const first = rows[ordered[0]]
    push({ phase: 'pick', activeLine: 8, player, ordered, rowIndex: ordered[0], why: `The first row of the sorted group is the earliest activity, so it is row 1 for player ${player}.`, message: `Player ${player}: row 1 is ${first.event_date}.` })
    kept.push({ player_id: player, first_login: first.event_date, device_id: first.device_id })
    push({ phase: 'pick', activeLine: 9, player, ordered, rowIndex: ordered[0], why: `Keep ${first.event_date} as player ${player}'s first login. The later rows of this group are not needed.`, message: `Keep player ${player} with first login ${first.event_date}.` })
  }

  const result = kept
    .map(entry => ({ player_id: entry.player_id, first_login: entry.first_login }))
    .sort((a, b) => a.player_id - b.player_id)
  push({ phase: 'done', activeLine: 11, result, why: `The player loop stops here because every group has been picked. Sort the kept rows by player_id and return them.`, message: `Done. ${result.length} players.` })
  return { input: rows, result, frames }
}

export const code = [
  'FUNCTION firstLoginPerPlayer(activity)',
  '  groups ← empty map: player_id → list of rows',
  '  FOR EACH row IN activity',
  '    APPEND row TO groups[row.player_id]',
  '  result ← empty list',
  '  FOR EACH player_id, rows IN groups',
  '    SORT rows BY event_date ascending',
  '    first ← rows[0]',
  '    APPEND {player_id, first_login: first.event_date} TO result',
  '  SORT result BY player_id',
  '  RETURN result',
]

export const python = `def game_play_analysis_i(activity):
    groups = {}
    for row in activity:
        groups.setdefault(row["player_id"], []).append(row)
    result = []
    for player_id, rows in groups.items():
        rows.sort(key=lambda row: row["event_date"])
        first = rows[0]
        result.append({"player_id": player_id, "first_login": first["event_date"]})
    result.sort(key=lambda row: row["player_id"])
    return result`

// Python and pseudocode share numbering, so each line maps to itself.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
