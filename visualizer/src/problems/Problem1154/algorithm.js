export const phases = [
  { id: 'start', label: 'Start', description: 'Leap status is set and the running total starts at the day of the month.' },
  { id: 'inspect', label: 'Inspect month', description: 'Look at one complete month that comes before the chosen month.' },
  { id: 'update', label: 'Add month', description: 'Add that month length to the running total.' },
  { id: 'done', label: 'Result', description: 'The running total is the one-based day number.' },
]

export const code = `function dayOfYear(year, month, day) {
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
  let total = day
  for (let m = 1; m < month; m++) total += monthLength(m, year)
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def days_in(m, year):
    if m == 2:
        leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
        return 29 if leap else 28
    return 30 if m in (4, 6, 9, 11) else 31


def day_of_year(year, month, day):
    leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
    total = day
    for m in range(1, month):
        total += days_in(m, year)
    return total`

// Line numbers in the JavaScript code and in the Python version of each step.
const L = { leap: 2, total: 3, loop: 4, add: 4, ret: 5 }
const PL = { leap: 9, total: 10, loop: 11, add: 12, ret: 13 }

const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
function isLeap(year) { return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 }
function monthLength(month, year) { return month === 2 && isLeap(year) ? 29 : DAYS[month - 1] }

export function parseInput(text) {
  const match = /^\s*(\d{4})-(\d{2})-(\d{2})\s*$/.exec(text)
  if (!match) throw new Error('Enter a date as YYYY-MM-DD.')
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3])
  if (year < 1900 || year > 2100) throw new Error('The year must be from 1900 to 2100.')
  if (month < 1 || month > 12) throw new Error('The month must be from 1 to 12.')
  const limit = monthLength(month, year)
  if (day < 1 || day > limit) throw new Error(`The day must be from 1 to ${limit} for that month.`)
  return { year, month, day }
}

export function buildTrace({ year, month, day }) {
  const leap = isLeap(year)
  const frames = []
  let total = day
  const counted = []
  const snapshot = (extra = {}) => ({
    year, month, day, leap, lengths: Array.from({ length: 12 }, (_, i) => monthLength(i + 1, year)),
    counted: [...counted], total, ...extra,
  })
  frames.push({
    phase: 'start', activeLine: L.leap, pythonLine: PL.leap,
    why: `Whether ${year} is a leap year decides if February has 28 or 29 days, and every later month length depends on that choice.`,
    compare: null,
    message: `${year} is ${leap ? 'a leap' : 'not a leap'} year, so February has ${leap ? 29 : 28} days.`,
    snapshot: snapshot(),
  })
  frames.push({
    phase: 'start', activeLine: L.total, pythonLine: PL.total,
    why: `The answer counts the days before this month and then the day itself, so the running total starts at ${day}, the day of the month.`,
    compare: null,
    message: `Start the total at day ${day} of month ${month}.`,
    snapshot: snapshot(),
  })
  for (let m = 1; m < month; m++) {
    const length = monthLength(m, year)
    frames.push({
      phase: 'inspect', activeLine: L.loop, pythonLine: PL.loop,
      why: `The loop repeats while the month number is less than ${month}. Month ${m} is earlier than the target, so its full length is added.`,
      compare: { left: { label: 'Month', value: m }, right: { label: 'Target month', value: month }, op: '<', verdict: 'Earlier than the target, so this month is added.' },
      message: `Month ${m} is complete and has ${length} days.`,
      snapshot: snapshot({ focus: m }),
    })
    total += length
    counted.push(m)
    frames.push({
      phase: 'update', activeLine: L.add, pythonLine: PL.add,
      why: `Month ${m} has ${length} days, so the running total grows by ${length} and now counts every day up to the end of month ${m}.`,
      compare: null,
      message: `Add ${length}. The total is now ${total}.`,
      snapshot: snapshot({ focus: m }),
    })
  }
  frames.push({
    phase: 'inspect', activeLine: L.loop, pythonLine: PL.loop,
    why: `The loop stops here because month ${month} is no longer less than the target month ${month}. All earlier months have been added.`,
    compare: { left: { label: 'Month', value: month }, right: { label: 'Target month', value: month }, op: '=', verdict: 'Not less than the target, so the loop exits.' },
    message: `All months before month ${month} are added.`,
    snapshot: snapshot(),
  })
  frames.push({
    phase: 'done', activeLine: L.ret, pythonLine: PL.ret,
    why: `The total already counts the earlier months and the day, so it is the one-based day number of ${day} in month ${month}.`,
    compare: null,
    message: `Day ${day} of month ${month} is day ${total} of the year.`,
    snapshot: snapshot(),
  })
  return { input: { year, month, day }, result: total, frames }
}
