// Independently written teaching model. The sample inputs are invented for this visualization.
export const code = `function divisorGameWins(n) {
  const wins = Array(n + 1).fill(false)
  for (let i = 1; i <= n; i++) {
    let found = false
    for (let x = 1; x < i && !found; x++) {
      if (i % x === 0 && !wins[i - x]) found = true
    }
    wins[i] = found
  }
  return wins[n]
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def divisor_game_wins(n):
    wins = [False] * (n + 1)
    for i in range(1, n + 1):
        found = False
        for x in range(1, i):
            if i % x == 0 and not wins[i - x]:
                found = True
                break
        wins[i] = found
    return wins[n]`

const PSEUDO = code.map(line => line.text)
const PY_LINES = python.split('\n')
function lineOf(lines, key) {
  const index = lines.findIndex(text => text.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}
const frame = (phase, pseudoKey, pyKey, message, snapshot, why, compare = null) => ({
  phase,
  activeLine: lineOf(PSEUDO, pseudoKey),
  pythonLine: lineOf(PY_LINES, pyKey),
  message,
  why,
  compare,
  snapshot,
})

export const phases = [
  { id: 'start', label: 'Start', description: 'Create a table with a state for every pile size up to n.' },
  { id: 'inspect', label: 'Try a divisor', description: 'For a pile size i, test each smaller divisor x that leaves a losing state.' },
  { id: 'update', label: 'Record state', description: 'A pile size is winning when some move reaches a losing state.' },
  { id: 'done', label: 'Result', description: 'Report whether the first player wins from n.' },
]

export const inputLabel = 'JSON object with n, for example {"n":9}'
export const complexity = 'O(n^2) time and O(n) space for the table. The visualizer accepts n up to 60 so every table entry can be shown.'
export const examples = [
  { label: 'Small even pile', input: '{"n":6}' },
  { label: 'Odd pile', input: '{"n":9}' },
  { label: 'Larger even pile', input: '{"n":16}' },
  { label: 'Starting pile of one', input: '{"n":1}' },
  { label: 'Largest pile allowed', input: '{"n":60}' },
  { label: 'Prime pile', input: '{"n":37}' },
  { label: 'Long run: generated pile', input: '{"n":6}' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || !Number.isInteger(input.n) || input.n < 1 || input.n > 60) {
    throw new Error('Use {"n": m} with an integer m from 1 to 60.')
  }
  return { n: input.n }
}

export function buildTrace({ n }) {
  const frames = []
  const wins = Array(n + 1).fill(false)
  frames.push(frame('start', 'const wins = Array(n + 1)', 'wins = [False]', `Prepare states 0 through ${n}, all losing until shown otherwise.`, { n, i: 0, wins: [...wins] },
    `We decide each pile size from 1 to ${n} in turn and repeat until pile ${n} is decided. Every state starts as losing, and a state turns winning only when a legal move reaches a losing state. The table starts with pile 0 and every pile up to ${n} still marked losing.`))
  for (let i = 1; i <= n; i++) {
    frames.push(frame('inspect', 'for (let i = 1; i <= n; i++)', 'for i in range', `Decide pile size ${i}.`, { n, i, x: null, wins: [...wins] },
      `Pile ${i} is the next state to decide. Every smaller pile is already in the table, so the only question is which divisors of ${i} lead to a losing smaller pile.`))
    let found = false
    for (let x = 1; x < i && !found; x++) {
      const divides = i % x === 0
      const remainder = i % x
      frames.push(frame('inspect', 'if (i % x === 0', 'if i % x == 0', divides
        ? `Taking ${x} leaves ${i - x}.`
        : `${x} does not divide ${i}, so it is not a legal move.`, { n, i, x, wins: [...wins] },
        divides
          ? `${x} divides ${i} with no remainder, so taking ${x} is legal and leaves pile ${i - x}. ${wins[i - x] ? `Pile ${i - x} is winning for the player to move, so this move hands the opponent a win and does not help.` : `Pile ${i - x} is losing, so this move may decide pile ${i}.`}`
          : `${i} divided by ${x} leaves remainder ${remainder}, so ${x} is not a legal move and is skipped.`,
        { left: { label: `${i} mod ${x}`, value: remainder }, right: { label: 'Zero', value: 0 }, op: divides ? '===' : '!==', verdict: divides ? 'Legal divisor, so check the pile it leaves.' : 'Not a divisor, so skip it.' }))
      if (divides && !wins[i - x]) {
        found = true
        frames.push(frame('update', 'found = true', 'found = True', `${i - x} is losing for the opponent, so ${i} is winning.`, { n, i, x, wins: [...wins] },
          `Pile ${i - x} is losing for the player to move, so the player who takes ${x} wins from ${i}. The loop stops here because one winning move is enough to decide pile ${i}; the remaining divisors need not be checked.`))
      }
    }
    wins[i] = found
    frames.push(frame('update', 'wins[i] = found', 'wins[i] = found', `State ${i} is ${found ? 'winning' : 'losing'}.`, { n, i, x: null, wins: [...wins] },
      found
        ? `The search found a legal move to a losing pile, so pile ${i} is winning and is recorded as W.`
        : `No legal divisor led to a losing pile, so pile ${i} is losing and stays L. Every move from ${i} gives the opponent a winning position.`))
  }
  const result = wins[n]
  frames.push(frame('done', 'return wins[n]', 'return wins[n]', `The first player ${result ? 'wins' : 'loses'} from ${n}.`, { n, i: n, wins: [...wins], result },
    `The loop stops here because every pile size from 1 to ${n} has been decided. The answer for pile ${n} is ${result ? 'winning' : 'losing'}, so the first player ${result ? 'wins' : 'loses'}.`))
  return { input: { n }, result, frames }
}
