// Template data for the 3986 "Template" stage. The template is the reusable pattern for
// "turn each mixed-radix reading (hours:minutes:seconds) into one count, then subtract".
// The code was verified against the existing solution on every start <= end pair of the
// enumerated times (see the report), plus empty-input cases.

const SIMILAR = [
  { number: 2224, title: 'Minimum Number of Operations to Convert Time', relation: 'variation_of', pattern: 'convert HH:MM readings to minutes, then take the difference' },
  { number: 539, title: 'Minimum Time Difference', relation: 'similar_to', pattern: 'convert clock readings to minutes and compare them' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'turn each date into a count, then subtract' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Convert readings to a count, then subtract',
  templateName: 'convert-then-difference',
  title: 'Clock readings to a count, then subtract',
  similarProblems: SIMILAR,
  code: `def elapsed(start, end):
    if not start or not end:
        return 0
    def to_seconds(clock):
        hours, minutes, seconds = (int(part) for part in clock.split(":"))
        return hours * 3600 + minutes * 60 + seconds
    return to_seconds(end) - to_seconds(start)
`,
  commonChanges: [
    { name: 'The unit size', text: 'Change the weights in to_seconds (3600, 60, 1) to match the unit: minutes only (60, 1), days, or a different radix. The subtraction stays the same.' },
    { name: 'The field format', text: 'Change the split and the unpacking when the reading has a different shape, such as HH:MM or a date with year, month and day.' },
    { name: 'Wrap-around', text: 'If the end can be earlier than the start (times that cross midnight), add one full period (86400 seconds, or 1440 minutes) when the difference is negative. This template assumes start <= end on the same day.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'The unit-by-unit form loops over the fields from least significant to most significant (seconds, then minutes, then hours), carrying a borrow between steps. Use it when the numbers are too big to combine, or when the fields are given as a list.' },
    { name: 'Recursive call', text: 'Recursive form: a helper takes the remaining fields, handles the last field, and calls itself on the rest (for example to_seconds(clock[1:]) with the weight passed down). The base case is a single field, which returns its value times its weight.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'When fields are read from a list by index, check i - 1 >= 0 before reading the previous field and i + 1 < len(fields) before reading the next. The borrow form reads only the current index, so it needs no neighbour checks.' },
    { name: 'Null checks', text: 'Return 0 for an empty or missing reading before splitting, because split on an empty string gives one part and the unpacking fails.' },
    { name: 'Fallback', text: 'If the reading does not match the expected format, report the format error instead of guessing (the workspace parser does this for HH:MM:SS input).' },
  ],
}
