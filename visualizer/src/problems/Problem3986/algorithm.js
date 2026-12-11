export const code = `the number of seconds from a start clock time to a later end time on the same day
  set start seconds to hours times 3600 plus minutes times 60 plus seconds
  set end seconds to hours times 3600 plus minutes times 60 plus seconds
  set elapsed to end seconds minus start seconds
  return elapsed`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = text => {
  const at = code.findIndex(c => c.text.includes(text))
  if (at < 0) throw new Error(`Missing pseudocode line: ${text}`)
  return at + 1
}

export const python = `def elapsed_seconds(start, end):
    def to_seconds(clock):
        hours, minutes, seconds = (int(part) for part in clock.split(":"))
        return hours * 3600 + minutes * 60 + seconds
    start_seconds = to_seconds(start)
    end_seconds = to_seconds(end)
    elapsed = end_seconds - start_seconds
    return elapsed
`
const pyLines = python.split('\n')
const P = text => {
  const at = pyLines.findIndex(line => line.includes(text))
  if (at < 0) throw new Error(`Missing python line: ${text}`)
  return at + 1
}

const CLOCK = /^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/

function clockParts(clock) {
  const match = CLOCK.exec(clock)
  if (!match) throw new Error('Times use the HH:MM:SS 24-hour format.')
  const [hours, minutes, seconds] = match.slice(1).map(Number)
  return { hours, minutes, seconds, total: hours * 3600 + minutes * 60 + seconds }
}

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input.start !== 'string' || typeof input.end !== 'string') throw new Error('Use an object with start and end strings.')
  const a = clockParts(input.start)
  const b = clockParts(input.end)
  if (b.total < a.total) throw new Error('End must not be earlier than start on the same day.')
  return { start: input.start, end: input.end }
}

export function buildTrace({ start, end }) {
  const a = clockParts(start)
  const b = clockParts(end)
  const frames = []
  frames.push({ pythonLine: P('start_seconds = to_seconds'), phase: 'start', activeLine: L('set start seconds'), a, b: null, elapsed: null, at: 'start', message: `Start ${start} is ${a.total} seconds after midnight.` })
  frames.push({ pythonLine: P('end_seconds = to_seconds'), phase: 'end', activeLine: L('set end seconds'), a, b, elapsed: null, at: 'end', message: `End ${end} is ${b.total} seconds after midnight.` })
  const elapsed = b.total - a.total
  frames.push({ pythonLine: P('elapsed = end_seconds'), phase: 'difference', activeLine: L('set elapsed to end seconds'), a, b, elapsed, at: 'diff', message: `${b.total} minus ${a.total} leaves ${elapsed} seconds.` })
  frames.push({ pythonLine: P('return elapsed'), phase: 'done', activeLine: L('return elapsed'), a, b, elapsed, at: 'done', message: `${elapsed} seconds elapsed.` })
  return { input: { start, end }, result: elapsed, frames }
}

const SUBTRACT_WITH_BORROW = `def elapsed_seconds(start, end):
    h1, m1, s1 = (int(part) for part in start.split(":"))
    h2, m2, s2 = (int(part) for part in end.split(":"))
    seconds = s2 - s1
    borrow = 0
    if seconds < 0:
        seconds += 60
        borrow = 1
    minutes = m2 - m1 - borrow
    borrow = 0
    if minutes < 0:
        minutes += 60
        borrow = 1
    hours = h2 - h1 - borrow
    return hours * 3600 + minutes * 60 + seconds
`

const STANDARD_DATETIME = `from datetime import datetime

def elapsed_seconds(start, end):
    fmt = "%H:%M:%S"
    a = datetime.strptime(start, fmt)
    b = datetime.strptime(end, fmt)
    return int((b - a).total_seconds())
`

export const alternatives = [
  {
    name: 'Subtract digit by digit with borrows',
    intuition: 'Treat each clock as three digits (hours, minutes, seconds) and subtract column by column, right to left, like pencil arithmetic. A negative seconds column borrows 60 from the minutes column, and a negative minutes column borrows 60 from the hours. Because the end is not earlier than the start, the hours column never goes negative after borrowing. No full-day total is built until the final combine.',
    time: 'O(1)',
    space: 'O(1)',
    code: SUBTRACT_WITH_BORROW,
    python: SUBTRACT_WITH_BORROW,
  },
  {
    name: 'Standard library datetime difference',
    intuition: 'Parse both readings as times with a fixed HH:MM:SS format and let the library subtract them. The difference of two datetime values is a timedelta, whose total seconds is the answer. Fewer lines, at the cost of relying on the parser, which accepts the same valid readings as the existing solution.',
    time: 'O(1)',
    space: 'O(1)',
    code: STANDARD_DATETIME,
    python: STANDARD_DATETIME,
  },
]
