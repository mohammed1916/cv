// Edge cases for 3986, split by origin. Expected answers are computed by the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Boundary', 'Carry', 'Zero', 'Day']

export const requirements = [
  { id: 'req-same-instant', title: 'Identical readings', origin: 'requirements', tag: 'Zero',
    derivationTrace: 'Requirement: the end may equal the start → the span is empty',
    inputExample: '{"start":"12:00:00","end":"12:00:00"}', description: 'Both readings name the same second, so no time passes between them.',
    testCriteria: 'The elapsed count is zero.' },
  { id: 'req-hour-carry', title: 'Crossing an hour', origin: 'requirements', tag: 'Carry',
    derivationTrace: 'Requirement: readings may straddle an hour mark → the span carries across the hour',
    inputExample: '{"start":"09:59:59","end":"10:00:00"}', description: 'The start is one second before the hour and the end is on the hour, so the span is one second long.',
    testCriteria: 'The elapsed count is one second, with the hour and the minutes both carried.' },
  { id: 'req-midnight-start', title: 'Starting at midnight', origin: 'requirements', tag: 'Boundary',
    derivationTrace: 'Requirement: 00:00:00 is a valid reading → it counts as zero seconds past midnight',
    inputExample: '{"start":"00:00:00","end":"00:00:01"}', description: 'The start is the first instant of the day, so its count is zero and the span is the end count alone.',
    testCriteria: 'The elapsed count equals the end reading in seconds.' },
  { id: 'req-full-day', title: 'Whole day span', origin: 'requirements', tag: 'Day',
    derivationTrace: 'Requirement: both readings share one day → the largest span is the last second of that day',
    inputExample: '{"start":"00:00:00","end":"23:59:59"}', description: 'The span covers every second of the day that the end reading allows, so the count is the largest one the format can produce.',
    testCriteria: 'The elapsed count equals 23:59:59 counted in seconds from midnight.' },
]

export const strategy = [
  { id: 'strat-column-borrow', title: 'Borrow across minutes and hours', origin: 'strategy', tag: 'Carry',
    derivationTrace: 'Strategy: the seconds column goes negative → borrow 60 from the minutes column',
    inputExample: '{"start":"00:00:59","end":"01:00:00"}', description: 'Subtracting column by column needs a borrow from the minutes, and then from the hours, before the total is built.',
    testCriteria: 'The column-by-column form and the total-seconds form give the same count.' },
  { id: 'strat-minute-borrow', title: 'Minutes borrow from the hour', origin: 'strategy', tag: 'Carry',
    derivationTrace: 'Strategy: the minutes column goes negative → the hours column gives up one hour',
    inputExample: '{"start":"08:59:30","end":"09:00:10"}', description: 'The seconds column wraps and the minutes column also goes negative, so the borrow passes into the hours.',
    testCriteria: 'The count matches the total-seconds difference of the two readings.' },
  { id: 'strat-total-seconds', title: 'Convert each reading first', origin: 'strategy', tag: 'Boundary',
    derivationTrace: 'Strategy: a reading becomes one count → subtracting two counts needs no borrow',
    inputExample: '{"start":"08:15:30","end":"09:45:10"}', description: 'Each clock becomes seconds past midnight, and the span is one subtraction of two whole numbers.',
    testCriteria: 'The visual shows both counts and their difference.' },
  { id: 'strat-one-second-end', title: 'One second before the day ends', origin: 'strategy', tag: 'Day',
    derivationTrace: 'Strategy: the last two seconds of the day → the count stays inside the day',
    inputExample: '{"start":"23:59:58","end":"23:59:59"}', description: 'Both readings sit at the end of the day, so the count must not wrap around to the start of the next day.',
    testCriteria: 'The elapsed count is the one-second span and no wrap-around is applied.' },
]
