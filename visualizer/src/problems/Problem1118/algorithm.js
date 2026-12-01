export const phases = [
  { id: 'start', label: 'Read input', description: 'Read the year and the month number.' },
  { id: 'inspect', label: 'Check month', description: 'Most months have a fixed length. February depends on the year.' },
  { id: 'leap', label: 'Leap rule', description: 'Test divisibility by 4, then the century exception and the 400 exception.' },
  { id: 'done', label: 'Answer', description: 'Return the number of days in the month.' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Number.isInteger(data.year) || !Number.isInteger(data.month)) throw new Error('Use an object with integer year and month, for example {"year":2000,"month":2}.')
  if (data.year < 1 || data.year > 9999) throw new Error('year must be from 1 to 9999.')
  if (data.month < 1 || data.month > 12) throw new Error('month must be from 1 to 12.')
  return { year: data.year, month: data.month }
}

export const code = `function daysInMonth(year, month) {
  if ([4, 6, 9, 11].includes(month)) {
    return 30
  }
  if (month === 2) {
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
    return leap ? 29 : 28
  }
  return 31
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def days_in_month(year, month):
    if month in (4, 6, 9, 11):
        return 30
    if month == 2:
        leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
        return 29 if leap else 28
    return 31`

export function buildTrace(input) {
  const { year, month } = input
  const frames = []
  // Each frame names its JavaScript line and its Python line (code is listed in order).
  const frame = (phase, jsLine, pyLine, message, snapshot, why, compare = null) => frames.push({ phase, activeLine: jsLine, pythonLine: pyLine, message, snapshot, why, compare })
  const base = { year, month, days: null, leapChecks: null }

  frame('start', 1, 1, `Read year ${year} and month ${month}. Only February depends on the year.`, base,
    `We check the month once and return its length. Only February needs the year, so the other months return at once. Here we read year ${year} and month ${month}.`)

  if ([4, 6, 9, 11].includes(month)) {
    frame('inspect', 2, 2, `Month ${month} is one of the 30-day months.`, base,
      `Month ${month} appears in the list of 30-day months 4, 6, 9 and 11, so its length is fixed at 30 and the year does not matter.`)
    frame('done', 3, 3, `Return 30 days for month ${month}.`, { ...base, days: 30 },
      `The function stops here because the month is in the 30-day list. It returns 30 without checking the year.`)
    return { input, result: 30, frames }
  }

  if (month === 2) {
    frame('inspect', 5, 4, 'February needs the leap rule, so the year matters.', base,
      `Month 2 is February, whose length depends on whether ${year} is a leap year. The next frames test the year.`)
    const div4 = year % 4 === 0
    const div100 = year % 100 === 0
    const div400 = year % 400 === 0
    const leap = div4 && (!div100 || div400)
    const note = !div4
      ? `${year} is not divisible by 4, so there is no leap day.`
      : !div100
        ? `${year} is divisible by 4 and is not a century year, so it is a leap year.`
        : div400
          ? `${year} is a century year divisible by 400, so it is a leap year.`
          : `${year} is a century year not divisible by 400, so it is not a leap year.`
    const checks = { div4, div100, div400, leap }
    frame('leap', 6, 5, note, { ...base, leapChecks: checks },
      `The leap rule checks ${year} % 4, then the century exception. Here ${year} % 4 is ${year % 4}, so the divisible-by-4 test ${div4 ? "passes" : "fails"}.`,
      { left: { label: `${year} % 4`, value: year % 4 }, right: { label: "Needed", value: 0 }, op: div4 ? "==" : "!=", verdict: div4 ? "Divisible by 4, so the year may be a leap year." : "Not divisible by 4, so there is no leap day." })
    const days = leap ? 29 : 28
    frame('done', 7, 6, `February of ${year} has ${days} days.`, { ...base, leapChecks: checks, days },
      `The function stops here because the leap rule has decided the year. February has ${days} days.`)
    return { input, result: days, frames }
  }

  frame('inspect', 2, 2, `Month ${month} is not in the 30-day list, so it has a fixed length.`, base,
    `Month ${month} is not in the 30-day list and is not February, so it is a 31-day month and the year does not matter.`)
  frame('done', 9, 7, `Return 31 days for month ${month}.`, { ...base, days: 31 },
    `The function stops here because month ${month} has a fixed 31-day length. It returns 31.`)
  return { input, result: 31, frames }
}

export const inputLabel = 'Year and month (JSON object)'
export const complexity = 'O(1) time and O(1) space.'
export const examples = [
  { label: 'Ordinary February', input: '{"year":2023,"month":2}' },
  { label: 'Leap year', input: '{"year":2024,"month":2}' },
  { label: 'Century exception', input: '{"year":1900,"month":2}' },
  { label: 'Divisible by 400', input: '{"year":2000,"month":2}' },
  { label: 'Thirty days', input: '{"year":2026,"month":4}' },
  { label: 'Smallest year and month', input: '{"year":1,"month":1}' },
  { label: 'Thirty-day month', input: '{"year":2023,"month":4}' },
  { label: 'Largest year and month', input: '{"year":9999,"month":12}' },
]
