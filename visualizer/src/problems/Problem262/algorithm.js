// Trips and Users is a SQL problem. This module simulates the query logic in JavaScript and Python
// (filter trips by the banned users, group by day, count cancellations). No SQL engine runs in the browser.
//
// Logic to reproduce: drop trips whose client or driver is banned, group the rest by request day, and report
// cancelled / total for each day, rounded half-up to two decimals.

export const phases = [
  { id: 'init', label: 'Ban list', description: 'Collect the users whose banned flag is Yes. Trips touching them are excluded.' },
  { id: 'skip', label: 'Exclude banned trip', description: 'This trip has a banned client or driver, so no day counter changes.' },
  { id: 'count', label: 'Count trip', description: 'Add the trip to its request day. Cancelled trips also increase the cancelled count.' },
  { id: 'done', label: 'Rates', description: 'Each day’s rate is cancelled ÷ total, rounded half-up to two decimals.' },
]

// Shape checks. The status domain and the banned flag values are the official ones as recalled, not yet checked
// against a local raw statement. Trips and Users are expected as arrays of rows keyed by the names used in the presets.
const STATUSES = ['completed', 'cancelled_by_driver', 'cancelled_by_client']

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array [trips, users].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2) throw new Error('Input must be a two-item array [trips, users].')
  const [trips, users] = parsed
  if (!Array.isArray(trips) || !Array.isArray(users)) throw new Error('Both trips and users must be arrays of rows.')
  trips.forEach((trip, index) => {
    if (!trip || !Number.isInteger(trip.client_id) || !Number.isInteger(trip.driver_id)) throw new Error(`Trip ${index} needs integer client_id and driver_id.`)
    if (!STATUSES.includes(trip.status)) throw new Error(`Trip ${index} has an unknown status; use ${STATUSES.join(', ')}.`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(trip.request_at))) throw new Error(`Trip ${index} needs request_at as YYYY-MM-DD.`)
  })
  users.forEach((user, index) => {
    if (!user || !Number.isInteger(user.users_id)) throw new Error(`User ${index} needs an integer users_id.`)
    if (user.banned !== 'Yes' && user.banned !== 'No') throw new Error(`User ${index} needs banned set to Yes or No.`)
  })
  return [trips, users]
}

// Half-up rounding of cancelled / total to two decimals.
export function rateOf(cancelled, total) {
  return Math.floor((200 * cancelled + total) / (2 * total)) / 100
}

export function buildTrace(parsed) {
  const [trips, users] = parsed
  const frames = []
  const banned = new Set(users.filter(user => user.banned === 'Yes').map(user => user.users_id))
  const totals = {}
  const daily = () => Object.keys(totals).sort().map(day => ({ day, total: totals[day].total, cancelled: totals[day].cancelled }))
  const push = fields => frames.push({ index: null, trip: null, output: null, banned: [...banned].sort((a, b) => a - b), daily: daily(), ...fields })

  push({ phase: 'init', activeLine: 2, message: `Ban list has ${banned.size} user(s).` })
  trips.forEach((trip, index) => {
    const snapshot = { client_id: trip.client_id, driver_id: trip.driver_id, status: trip.status, request_at: trip.request_at }
    if (banned.has(trip.client_id) || banned.has(trip.driver_id)) {
      push({ phase: 'skip', activeLine: 5, index, trip: snapshot, message: `Trip ${index} has a banned client or driver, so it is excluded.` })
      return
    }
    const entry = totals[trip.request_at] ?? (totals[trip.request_at] = { total: 0, cancelled: 0 })
    entry.total += 1
    const cancelled = trip.status !== 'completed'
    if (cancelled) entry.cancelled += 1
    push({
      phase: 'count', activeLine: cancelled ? 7 : 6, index, trip: snapshot,
      message: `Trip ${index} on ${trip.request_at} is ${cancelled ? 'cancelled' : 'completed'}.`,
    })
  })

  const output = Object.keys(totals).sort().map(day => ({ day, rate: rateOf(totals[day].cancelled, totals[day].total) }))
  push({ phase: 'done', activeLine: 8, output, message: `Rates for ${output.length} day(s) computed.` })
  return { input: parsed, result: output, frames }
}

export const code = [
  'FUNCTION cancellationRate(trips, users)',
  '  banned ← ids of users with banned = "Yes"',
  '  totals ← empty map from day to (total, cancelled)',
  '  FOR EACH trip IN trips',
  '    IF client or driver IS IN banned THEN CONTINUE',
  '    totals[day].total ← totals[day].total + 1',
  '    IF status ≠ "completed" THEN totals[day].cancelled ← totals[day].cancelled + 1',
  '  RETURN each day with ROUND(cancelled / total, 2)',
]

export const python = `def cancellation_rate(trips, users):
    banned = {user['users_id'] for user in users if user['banned'] == 'Yes'}
    totals = {}
    for trip in trips:
        if trip['client_id'] in banned or trip['driver_id'] in banned:
            continue
        day = trip['request_at']
        total, cancelled = totals.get(day, (0, 0))
        if trip['status'] != 'completed':
            cancelled += 1
        totals[day] = (total + 1, cancelled)
    # Half-up rounding to two decimals, kept as integer hundredths.
    return [(day, (200 * cancelled + total) // (2 * total))
            for day, (total, cancelled) in sorted(totals.items())]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 11, 7: 9, 8: 13 }
