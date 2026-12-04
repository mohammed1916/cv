// Pure narration for the guided story. No JSX here, so node tests can import it directly.
// Day numbers are 0-based inside the trace; the text speaks of day 1, day 2, ...

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// The deposit rule, written once: day d (0-based) deposits (week number) + (weekday offset) where week number starts at 1.
export const depositOn = day => Math.floor(day / 7) + 1 + (day % 7)

// Edge example inputs, keyed by edge scene id. Each is also one of the problem's examples.
export const EDGE_EXAMPLES = {
  'edge-first-day': '1',
  'edge-end-of-first-week': '7',
  'edge-first-higher-monday': '8',
}

const TEXT = {
  'problem-input': [
    'The input is one integer n, from 1 to 1000, which counts consecutive days.',
    'Day 1 is a Monday, and the days run in order from there.',
  ],
  'problem-output': [
    'The output is the total money saved after all n days.',
    'Every day adds one deposit to the total, and nothing is ever taken back out.',
  ],
  'edge-first-day': [
    'On day 1 the bank deposits 1, since that day is Monday of week 1.',
    'With n = 1 the answer is only that deposit, so the total is 1.',
  ],
  'edge-end-of-first-week': [
    'Days 1 to 7 deposit 1, 2, 3, 4, 5, 6 and 7 in turn.',
    'Their sum is 28, so n = 7 gives a total of 28.',
  ],
  'edge-first-higher-monday': [
    'Day 8 is the second Monday, so its base is the week number 2 rather than 8.',
    'It deposits 2, and the total after eight days is 28 + 2 = 30.',
  ],
  'req-partial-week': [
    'The input can stop in the middle of a week, so the last week may be incomplete.',
    'For n = 13, week two contributes only six days: 2, 3, 4, 5, 6 and 7, which sum to 27.',
    'The total is 28 + 27 = 55.',
  ],
  'req-monday-reset': [
    'Monday does not continue from Sunday. Sunday of week 1 deposits 7.',
    'Monday of week 2 deposits 2, not 8, because the amount restarts at the week number.',
  ],
  'req-week-block': [
    'A full week W deposits W, W + 1, up to W + 6, so its sum is 7W + 21.',
    'Week 1 sums to 28 and week 2 sums to 35, so each full week is 7 more than the last.',
  ],
  'req-input-range': [
    'The input n is between 1 and 1000, so the loop runs at most 1000 times.',
    'That is short enough to visit every day, so checking each deposit directly is safe.',
  ],
  'req-total-not-last': [
    'The answer is the running total, not the last day\'s deposit.',
    'For n = 8 the last deposit is 2, but the total saved is 30.',
  ],
  'intuition-daily-step': [
    'Each day deposits one more than the day before, starting from 1.',
    'Inside one week that makes a staircase: 1, 2, 3, 4, 5, 6, 7.',
  ],
  'intuition-monday-reset': [
    'On Monday the staircase starts again, one level higher than the previous Monday.',
    'So Monday\'s deposit is simply the week number, and the weekday offset is added on the other days.',
  ],
  'intuition-week-block': [
    'Each full week forms a block whose sum is 7W + 21 for week W.',
    'Moving from one block to the next adds exactly 7, so the weekly sums climb in a steady pattern.',
  ],
  'alt-simulate-days': [
    'Loop over every day and add that day\'s deposit to a running total.',
    'This takes O(n) time and O(1) extra space, and the reset rule stays visible in one line.',
  ],
  'alt-week-formula': [
    'Sum the complete weeks with the block formula, then add the leftover days of the partial week.',
    'This is O(1) time, but it has more arithmetic that can go wrong with an off-by-one error.',
  ],
  'alt-loop-weeks': [
    'Loop over weeks instead of days, adding 7W + 21 for each full week.',
    'Then add the remaining days one at a time, which takes about n / 7 steps for the weeks.',
  ],
  'chosen-simulation': [
    'Simulate day by day with a running total, because n is at most 1000.',
    'The reset is a single line of arithmetic, so the loop is short and easy to check against the statement.',
  ],
}

const STAGE_KIND = { 'impl-deposit': 'deposit', 'impl-start': 'start', 'impl-done': 'done' }

function depositNarration(frame) {
  const day = frame.day
  const week = Math.floor(day / 7) + 1
  const offset = day % 7
  const before = frame.snapshot.total - frame.amount
  const lines = [
    `Day ${day + 1} is ${WEEKDAYS[offset]} of week ${week}.`,
    `It deposits the week number ${week} plus the weekday offset ${offset}, which gives ${frame.amount}.`,
  ]
  if (offset === 0) lines.push('Monday restarts from the week number, not from the previous Sunday.')
  lines.push(`The running total moves from ${before} to ${frame.snapshot.total}.`)
  return lines.join(' ')
}

// Implementation scenes turn one trace phase into beats. Non-trace scenes return fixed text.
export function getLearningSteps({ scene, run }) {
  const phase = STAGE_KIND[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => {
      let narration
      if (phase === 'deposit') narration = depositNarration(frame)
      else if (phase === 'start') narration = 'The total starts at 0 because no day has been counted yet. The account is empty before the first deposit.'
      else narration = `The loop has finished after ${run.input} days. The total ${frame.result} is returned, and each deposit was added exactly once.`
      return { title: scene.title, narration, step: frame }
    })
  }
  const lines = TEXT[scene.id]
  if (!lines) return [{ title: scene.title, narration: scene.title, step: null }]
  return [{ title: scene.title, narration: lines.join(' '), step: null }]
}
