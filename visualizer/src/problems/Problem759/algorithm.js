const CODE_TEXT = `function employeeFreeTime(schedules) {
  const flat = []
  for (const busy of schedules) for (const [start, end] of busy) flat.push([start, end]) // flatten every employee's busy intervals
  flat.sort((a, b) => a[0] - b[0] || a[1] - b[1]) // sort the list by start time
  const free = []
  let reach = null // no time seen yet
  for (const [start, end] of flat) { // for each interval in sorted order
    if (reach !== null && start > reach) free.push([reach, start]) // if reach exists and start is after it, that gap is free
    reach = reach === null || end > reach ? end : reach // set reach to the later end
  }
  return free // return the free gaps
}`

export const code = CODE_TEXT.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def employee_free_time(schedules):
    intervals = []
    for busy in schedules:
        for start, end in busy:
            intervals.append((start, end))
    intervals.sort()
    free = []
    reach = None
    for start, end in intervals:
        if reach is not None and start > reach:
            free.append([reach, start])
        if reach is None or end > reach:
            reach = end
    return free


if __name__ == "__main__":
    print(employee_free_time([[[1, 2], [5, 6]], [[1, 3]], [[4, 10]]]))
`

const PY_LINES = python.split('\n')
const L = text => {
  const index = code.findIndex(item => item.text.includes(text))
  if (index < 0) throw new Error(`Missing pseudocode line: ${text}`)
  return index + 1
}
const P = text => {
  const index = PY_LINES.findIndex(item => item.includes(text))
  if (index < 0) throw new Error(`Missing python line: ${text}`)
  return index + 1
}

const MAX_EMPLOYEES = 4
const MAX_INTERVALS = 5
const MAX_TIME = 50

export function parseInput(text) {
  const schedules = JSON.parse(text)
  if (!Array.isArray(schedules) || schedules.length < 1 || schedules.length > MAX_EMPLOYEES) {
    throw new Error(`Use a list of 1 to ${MAX_EMPLOYEES} employees.`)
  }
  for (const busy of schedules) {
    if (!Array.isArray(busy) || busy.length > MAX_INTERVALS) throw new Error(`Each employee has at most ${MAX_INTERVALS} intervals.`)
    let previousEnd = -Infinity
    for (const pair of busy) {
      if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger)) throw new Error('Each interval is [start, end] with integers.')
      const [start, end] = pair
      if (start < 0 || end > MAX_TIME || start >= end) throw new Error(`Each interval needs 0 <= start < end <= ${MAX_TIME}.`)
      if (start < previousEnd) throw new Error("An employee's intervals are sorted and do not overlap.")
      previousEnd = end
    }
  }
  return schedules
}

export function buildTrace(schedules) {
  const frames = []
  const add = (phase, line, py, message, state) => frames.push({ phase, activeLine: L(line), pythonLine: P(py), message, compare: null, ...state })
  const flat = []
  schedules.forEach((busy, owner) => busy.forEach(([start, end]) => flat.push({ owner, start, end })))
  add('flatten', 'flatten every', 'intervals.append', `Collected ${flat.length} busy intervals from ${schedules.length} employees.`, { items: flat.slice(), current: -1, reach: null, free: [], result: null,
    why: `We do this step and repeat it until every busy interval is sorted and swept. First, collect the ${flat.length} busy intervals of all ${schedules.length} employees into one list, ignoring who owns each one.` })
  const sorted = flat.slice().sort((a, b) => a.start - b.start || a.end - b.end)
  add('sort', 'sort the list', 'intervals.sort()', 'Sorted every interval by start time.', { items: sorted.slice(), current: -1, reach: null, free: [], result: null,
    why: 'Sorting by start time puts the busy intervals in timeline order, so a free gap can only appear when an interval starts after everything before it has ended.' })
  const free = []
  let reach = null
  sorted.forEach((item, index) => {
    const before = reach
    add('compare', 'for each interval', 'for start, end in intervals', `Interval [${item.start}, ${item.end}] of employee ${item.owner} is next.`, { items: sorted, current: index, reach, free: free.slice(), result: null,
      why: before === null
        ? `Interval [${item.start}, ${item.end}] is the first one, so there is no reach yet and nothing to compare against.`
        : `Compare the start ${item.start} of [${item.start}, ${item.end}] with the reach ${before}, the latest end seen so far.`,
      compare: before === null ? null : { left: { label: 'Start', value: item.start }, right: { label: 'Reach', value: before }, op: item.start > before ? '>' : '<=', verdict: item.start > before ? 'The start is after reach, so there is a free gap.' : 'The start overlaps reach, so there is no gap here.' } })
    if (reach !== null && item.start > reach) {
      free.push([reach, item.start])
      add('gap', 'if reach exists', 'free.append', `Start ${item.start} is after reach ${reach}, so [${reach}, ${item.start}] is free.`, { items: sorted, current: index, reach, free: free.slice(), result: null,
        why: `Nobody is busy from ${reach} to ${item.start}, so [${reach}, ${item.start}] is recorded as a free gap.` })
    }
    reach = reach === null || item.end > reach ? item.end : reach
    add('extend', 'set reach', 'reach = end', `Reach is now ${reach}.`, { items: sorted, current: index, reach, free: free.slice(), result: null,
      why: before === null
        ? `Reach was empty, so it becomes the end ${item.end} of this interval.`
        : item.end > before
          ? `The end ${item.end} is later than reach ${before}, so reach moves forward to ${item.end}.`
          : `The end ${item.end} does not pass reach ${before}, so reach stays at ${before}.`,
      compare: before === null ? null : { left: { label: 'End', value: item.end }, right: { label: 'Reach', value: before }, op: item.end > before ? '>' : '<=', verdict: item.end > before ? 'Later, so reach advances.' : 'Not later, so reach stays.' } })
  })
  add('done', 'return the free gaps', 'return free', `${free.length} free gap${free.length === 1 ? '' : 's'} found.`, { items: sorted, current: -1, reach, free: free.slice(), result: free.map(gap => gap.slice()),
    why: `The loop stops here because every interval in sorted order has been checked. The last reach is ${reach}, and the ${free.length} gap${free.length === 1 ? '' : 's'} between busy stretches are the free time.` })
  return { input: schedules, result: free, frames }
}
