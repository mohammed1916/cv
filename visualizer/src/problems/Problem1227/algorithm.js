// Teaching rule: the first passenger picks a seat at random. Each later passenger keeps their own seat when it is free, and otherwise chooses at random. Only the first choice can make the last passenger's seat free or taken; the middle choices are symmetric and leave the answer at one half.

export const phases = [
  { id: 'start', label: 'Passenger 1', description: 'The first passenger picks any of the n seats uniformly at random.' },
  { id: 'seat1', label: 'Seat 1', description: 'The first passenger takes seat 1, so the last passenger finds their own seat free.' },
  { id: 'middle', label: 'Middle seats', description: 'The first passenger takes a middle seat. The displaced choices are symmetric between seat 1 and seat n, so the chance is one half.' },
  { id: 'seatN', label: 'Seat n', description: 'The first passenger takes the last passenger\'s seat, so it can never be theirs.' },
  { id: 'done', label: 'Result', description: 'Add the three contributions.' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"n": 3}.')
  if (!Number.isInteger(input.n) || input.n < 1 || input.n > 100000) throw new Error('n must be an integer from 1 to 100000.')
  return { n: input.n }
}

export function buildTrace({ n }) {
  const frames = []
  if (n === 1) {
    frames.push({
      phase: 'start', activeLine: L('if (n === 1)'), pythonLine: P('if n == 1'),
      message: 'With one passenger there is no competing seat, so the probability is 1.',
      why: 'The only passenger is also the last one, and the only seat is theirs, so nothing can take it.',
      compare: { left: { label: 'Passengers', value: n }, right: { label: 'Seats', value: 1 }, op: '=', verdict: 'One passenger and one seat, so the seat is always theirs.' },
      snapshot: { n, seat1: 1, middle: 0, seatN: 0, running: 1 },
    })
    frames.push({
      phase: 'done', activeLine: L('return 1'), pythonLine: P('return 1.0'),
      message: 'The answer is 1.',
      why: 'The single case has been checked, so the probability is certain.',
      compare: null,
      snapshot: { n, seat1: 1, middle: 0, seatN: 0, running: 1 },
    })
    return { input: { n }, result: 1, frames }
  }
  const seat1 = 1 / n
  const middleCount = n - 2
  const middle = middleCount / n * 0.5
  const seatN = 0
  frames.push({
    phase: 'start', activeLine: L('const seat1 = 1 / n'), pythonLine: P('seat1 = 1 / n'),
    message: `The first passenger picks one of ${n} seats, each with probability 1/${n}.`,
    why: 'The first passenger picks a seat at random, and that one choice sets up every later decision, so the cases split by which seat it is.',
    compare: null,
    snapshot: { n, seat1: null, middle: null, seatN: null, running: 0 },
  })
  frames.push({
    phase: 'seat1', activeLine: L('const seat1 = 1 / n'), pythonLine: P('seat1 = 1 / n'),
    message: `Seat 1 is chosen with probability 1/${n}. Then the last passenger finds seat ${n} free, so this case contributes ${seat1.toFixed(6)}.`,
    why: 'If the first passenger takes seat 1, no one has displaced the last passenger, so their own seat is still free.',
    compare: { left: { label: 'Last seat', value: n }, right: { label: 'Seat taken first', value: 1 }, op: '≠', verdict: 'Seat n is not seat 1, so the last passenger finds it free.' },
    snapshot: { n, seat1, middle: null, seatN: null, running: seat1 },
  })
  frames.push({
    phase: 'middle', activeLine: L('const middle = ((n - 2)'), pythonLine: P('middle ='),
    message: `${middleCount} middle seats each contribute half their probability, for a total of ${middle.toFixed(6)}.`,
    why: 'A middle first choice displaces a passenger, and that passenger is equally likely to end up in seat 1 or seat n, so half of these cases succeed.',
    compare: { left: { label: 'Chance seat n is free', value: 0.5 }, right: { label: 'Chance seat n is taken', value: 0.5 }, op: '=', verdict: 'The two outcomes are equally likely, so half of each middle case succeeds.' },
    snapshot: { n, seat1, middle, seatN: null, running: seat1 + middle },
  })
  frames.push({
    phase: 'seatN', activeLine: L('const seatN = 0'), pythonLine: P('seatN ='),
    message: `Seat ${n} is chosen with probability 1/${n}, which takes the last passenger's seat. It contributes 0.`,
    why: 'If the first passenger sits in seat n, the last passenger\'s seat is already taken, so this case can never succeed.',
    compare: { left: { label: 'Seat taken first', value: n }, right: { label: 'Last passenger seat', value: n }, op: '=', verdict: 'It is the last passenger\'s seat, so it is taken and this case adds nothing.' },
    snapshot: { n, seat1, middle, seatN, running: seat1 + middle },
  })
  const result = seat1 + middle + seatN
  frames.push({
    phase: 'done', activeLine: L('return seat1 + middle + seatN'), pythonLine: P('return seat1 + middle + seatN'),
    message: `Total: ${seat1.toFixed(6)} + ${middle.toFixed(6)} + 0 = ${result.toFixed(6)}.`,
    why: 'The three cases cover every first choice, so adding their contributions gives the full probability.',
    compare: null,
    snapshot: { n, seat1, middle, seatN, running: result },
  })
  return { input: { n }, result, frames }
}

const codeLines = [
  "function nthPassengerSeatProbability(n) {",
  "  if (n === 1) return 1",
  "  const seat1 = 1 / n",
  "  const middle = ((n - 2) / n) * 0.5",
  "  const seatN = 0",
  "  return seat1 + middle + seatN",
  "}",
]
export const code = codeLines.map((text, index) => ({ line: index + 1, text }))

export const python = `def last_passenger_probability(n):
    if n == 1:
        return 1.0
    seat1 = 1 / n
    middle = (n - 2) / n * 0.5
    seatN = 0.0
    return seat1 + middle + seatN`

const pyLines = python.split('\n')
const L = s => {
  const i = codeLines.findIndex(t => t.includes(s))
  if (i < 0) throw new Error(`Missing code line: ${s}`)
  return i + 1
}
const P = s => {
  const i = pyLines.findIndex(t => t.includes(s))
  if (i < 0) throw new Error(`Missing python line: ${s}`)
  return i + 1
}
