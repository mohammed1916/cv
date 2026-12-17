const RESULT = ['seat_id']

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(Array.isArray(input.cinema) && input.cinema.length <= 60, 'Cinema must contain at most 60 records.')
  for (const row of input.cinema) {
    need(row && typeof row === 'object' && 'seat_id' in row && 'free' in row, 'Cinema needs seat_id and free.')
    need(Number.isInteger(row.seat_id) && row.seat_id >= 1 && row.seat_id <= 1000000, 'seat_id must be a positive integer.')
    need(row.free === 0 || row.free === 1, 'free must be 0 or 1.')
  }
  need(new Set(input.cinema.map(r => r.seat_id)).size === input.cinema.length, 'Cinema IDs must be unique.')
  return input
}

export function buildTrace(input) {
  const seats = [...input.cinema].sort((a, b) => a.seat_id - b.seat_id)
  const sequence = seats.map(s => `seat ${s.seat_id}`)
  const at = new Map(seats.map((s, i) => [s.seat_id, i]))
  const free = new Set(seats.filter(s => s.free === 1).map(s => s.seat_id))
  const marks = {}
  seats.forEach((s, i) => { marks[i] = s.free === 1 ? 'free' : 'taken' })
  const kept = []
  const frames = [{
    sequence, index: -1, marks: { ...marks }, metrics: { freeSeats: free.size }, resultRecords: { label: 'Result so far', columns: RESULT, rows: [] },
    message: 'Free seats are marked; taken seats can never qualify. A free seat qualifies when the seat numbered one lower or one higher is also free.', phase: 'start', activeLine: 1,
  }]
  const snap = (phase, message, activeLine, extra) => frames.push({ sequence, index: -1, marks: { ...marks }, resultRecords: { label: 'Result so far', columns: RESULT, rows: kept.map(r => ({ ...r })) }, metrics: {}, ...extra, message, phase, activeLine })
  for (const seat of [...free].sort((a, b) => a - b)) {
    const i = at.get(seat)
    const left = free.has(seat - 1), right = free.has(seat + 1)
    const nearby = [left && at.get(seat - 1), right && at.get(seat + 1)].filter(x => x !== false)
    snap('inspect', `Seat ${seat}: seat ${seat - 1} is ${left ? 'free' : 'not free'} and seat ${seat + 1} is ${right ? 'free' : 'not free'}.`, 4, {
      index: i, window: [Math.min(i, ...nearby), Math.max(i, ...nearby)],
      table: [[seat - 1, left ? 'free' : 'not free'], [seat, 'current'], [seat + 1, right ? 'free' : 'not free']], tableHeaders: ['Seat number', 'State'], tableCaption: 'Neighbors by seat number',
      metrics: { seat, leftFree: left, rightFree: right, keep: left || right },
    })
    if (left || right) { kept.push({ seat_id: seat }); marks[i] = 'kept' } else marks[i] = 'isolated'
    snap('update', left || right ? `Seat ${seat} touches a free neighbor, so it is part of a consecutive group. Keep it.` : `Seat ${seat} has no free neighbor, so it is an isolated free seat. Skip it.`, left || right ? 5 : 4, {
      index: i, metrics: { seat, keep: left || right, keptSoFar: kept.length },
    })
  }
  const result = kept.map(r => ({ ...r }))
  frames.push({ sequence, index: -1, marks: { ...marks }, metrics: { keptSeats: result.length }, resultRecords: { label: 'Result', columns: RESULT, rows: result }, result, message: `${result.length} seat${result.length === 1 ? '' : 's'} belong to a consecutive free group.`, phase: 'done', activeLine: 6 })
  return { input, result, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "List free seats that belong to a consecutive available group of at least two."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "A free seat qualifies exactly when the seat immediately before or after it is also free. Looking up numeric neighbors avoids confusing adjacent input rows with adjacent seat numbers."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "A free seat qualifies exactly when the seat immediately before or after it is also free. Looking up numeric neighbors avoids confusing adjacent input rows with adjacent seat numbers."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "List free seats that belong to a consecutive available group of at least two."
  }
]
export const code = [
  'free = set of seat_id where free = 1',
  'answer = []',
  'for seat in sorted(free):',
  '    if seat - 1 in free or seat + 1 in free:',
  '        append seat to answer',
  'return answer',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def consecutiveSeats(cinema):\n    available = {row['seat_id'] for row in cinema if row['free'] == 1}\n    answer = []\n    for seat in sorted(available):\n        if seat - 1 in available or seat + 1 in available:  # step: neighbor\n            answer.append({'seat_id': seat})\n    return answer  # step: return"
