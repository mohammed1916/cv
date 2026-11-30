// Sort by start time, then keep a min-heap of the end times of rooms in use. A meeting reuses
// the room whose meeting ends earliest if that end is no later than its start; otherwise a new
// room is opened. The heap size is the number of rooms ever needed.
export const phases = [
  { id: 'init', label: 'Sort', description: 'Sort the meetings by start time.' },
  { id: 'check', label: 'Check earliest', description: 'Look at the room whose meeting ends earliest. If it ends by this start, that room is free.' },
  { id: 'reuse', label: 'Free a room', description: 'Pop the free room from the heap so this meeting can take it.' },
  { id: 'assign', label: 'Assign', description: 'Push this meeting into a room, either the freed one or a newly opened one.' },
  { id: 'done', label: 'Complete', description: 'Return the number of rooms: the heap size equals the rooms opened.' },
]

// Visual limits: the input is a JSON array of [start, end] pairs of non-negative integers with
// start < end. The official count and value limits are not enforced here (unverified).
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of [start, end] pairs, for example [[0,30],[5,10]].')
  }
  if (!Array.isArray(value)) throw new Error('Input must be an array.')
  value.forEach((pair, index) => {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger) || pair[0] < 0) {
      throw new Error(`Meeting ${index + 1} must be [start, end] with non-negative integers.`)
    }
    if (pair[0] >= pair[1]) throw new Error(`Meeting ${index + 1} must start before it ends.`)
  })
  return value
}

export function buildTrace(meetings) {
  const sorted = meetings.map(([start, end]) => [start, end]).sort((a, b) => a[0] - b[0])
  const frames = []
  // heap: rooms in use, kept ordered by end time so heap[0] is the earliest to free up.
  let heap = []
  let opened = 0
  const snapshot = () => heap.map(room => ({ id: room.id, end: room.end, meeting: [...room.meeting] })).sort((a, b) => a.id - b.id)
  const push = fields => frames.push({ index: null, meeting: null, assignedId: null, ...fields, rooms: snapshot() })
  const insert = room => {
    const at = heap.findIndex(other => other.end > room.end)
    if (at === -1) heap.push(room)
    else heap.splice(at, 0, room)
  }

  push({ phase: 'init', activeLine: 2, compare: null,
    why: `We do this step and repeat it until every meeting has a room. First the ${sorted.length} meeting(s) are sorted by start time, so each one is handled in order of when it begins.`,
    message: `Sort ${sorted.length} meeting(s) by start time.` })
  sorted.forEach(([start, end], index) => {
    const earliest = heap[0]
    push({ phase: 'check', index, meeting: [start, end], activeLine: 5,
      why: earliest
        ? `Meeting ${start}–${end} starts at ${start}. The room that frees earliest ends at ${earliest.end}, so we compare those two times to see if that room is free.`
        : `Meeting ${start}–${end} starts at ${start}, but the heap is empty, so no room can be reused yet.`,
      compare: earliest ? { left: { label: 'Earliest room end', value: earliest.end }, right: { label: 'This start', value: start }, op: earliest.end <= start ? '<=' : '>', verdict: earliest.end <= start ? 'The room is free by this start, so it can be reused.' : 'The room is still busy, so a new room is needed.' } : null,
      message: earliest
        ? `Meeting ${start}–${end}: the earliest room ends at ${earliest.end}${earliest.end <= start ? ', which is by this start, so it is free.' : ', after this start, so no room is free.'}`
        : `Meeting ${start}–${end}: no rooms are open yet.` })
    let id
    if (earliest && earliest.end <= start) {
      heap.shift()
      id = earliest.id
      push({ phase: 'reuse', index, meeting: [start, end], activeLine: 5, assignedId: null, compare: null,
        why: `Room ${id} ends at ${earliest.end}, which is not later than ${start}. Popping it from the heap frees the room for this meeting.`,
        message: `Pop room ${id} from the heap; it is free.` })
    } else {
      opened += 1
      id = opened
    }
    insert({ id, end, meeting: [start, end] })
    push({ phase: 'assign', index, meeting: [start, end], activeLine: 6, assignedId: id, compare: null,
      why: earliest && earliest.end <= start
        ? `Room ${id} now holds ${start}–${end}, and its new end time ${end} goes back into the heap.`
        : `No room was free, so a new room ${id} is opened for ${start}–${end}. Its end time ${end} goes into the heap.`,
      message: earliest && earliest.end <= start
        ? `Room ${id} takes ${start}–${end}.`
        : `No room is free, so open room ${id} for ${start}–${end}.` })
  })
  const result = heap.length
  push({ phase: 'done', activeLine: 7, compare: null,
    why: `The loop stops here because every meeting has been placed. The heap holds ${result} room end time(s), so ${result} room(s) are needed.`,
    message: `Done: ${result} room(s) needed.` })
  return { input: meetings, result, frames }
}

export const code = [
  'FUNCTION minMeetingRooms(intervals)',
  '  sort intervals by start time',
  '  rooms ← empty min-heap of end times',
  '  FOR EACH (start, end) IN intervals',
  '    IF rooms is not empty AND min(rooms) ≤ start THEN pop the min (reuse its room)',
  '    push end into rooms (reusing the popped room number when one was popped)',
  '  RETURN size of rooms',
]

export const python = `import heapq

def min_meeting_rooms(intervals):
    intervals.sort(key=lambda interval: interval[0])
    rooms = []
    for start, end in intervals:
        if rooms and rooms[0] <= start:
            heapq.heappop(rooms)
        heapq.heappush(rooms, end)
    return len(rooms)
`

export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 8, 7: 9 }
