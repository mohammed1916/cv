// Knockout search for two tracked players. Players 1..n stand in a row; each round pairs the outermost
// remaining players, one winner per pair advances, and an odd middle player advances without a match.
// A tracked player must win every match to reach the other tracked player, so only ordinary pairs have a free choice.

export const phases = [
  { id: 'round', label: 'Pair up', description: 'Pair each player with the mirror player from the other end of the row.' },
  { id: 'pair', label: 'Check pair', description: 'Compare this pair with the two tracked players.' },
  { id: 'meet', label: 'Meet', description: 'The tracked players are paired, so this round is recorded.' },
  { id: 'choose', label: 'Winner choice', description: 'Pick who advances from each free pair, then play the next round.' },
  { id: 'done', label: 'Result', description: 'Report the earliest and latest rounds that were recorded.' },
]

// Visual cap: the search tries every free winner pattern, so the trace takes 2 to 8 players.
export function parseInput(text) {
  let input
  try {
    input = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an object such as {"n":4,"first":1,"second":2}.')
  }
  if (!Number.isInteger(input?.n) || input.n < 2 || input.n > 8) throw new Error('n must be an integer from 2 to 8 (visual limit).')
  const { first, second } = input
  if (!Number.isInteger(first) || !Number.isInteger(second) || first < 1 || second < 1 || first > input.n || second > input.n || first === second) {
    throw new Error('first and second must be two different players from 1 to n.')
  }
  return { n: input.n, first, second }
}

const isTracked = (a, b, first, second) => (a === first && b === second) || (a === second && b === first)

export function buildTrace({ n, first, second }) {
  const frames = []
  const found = []
  const players = Array.from({ length: n }, (_, i) => i + 1)
  const push = fields => frames.push({ first, second, found: [...found], ...fields })

  const play = (row, round) => {
    const m = row.length
    const k = Math.floor(m / 2)
    const pairs = Array.from({ length: k }, (_, i) => [row[i], row[m - 1 - i]])
    push({ phase: 'round', activeLine: 6, pythonLine: 8, round, row: [...row], pairs,
      why: 'Pairs come from the two ends inward, so the outermost players meet first.',
      message: `Round ${round}: ${pairs.map(([a, b]) => `${a} vs ${b}`).join(', ') || 'no pairs'}.` })

    for (const [a, b] of pairs) {
      const meets = isTracked(a, b, first, second)
      push({ phase: 'pair', activeLine: 7, pythonLine: 10, round, row: [...row], pairs,
        why: 'A pair can only be the meeting if it holds exactly the two tracked players.',
        message: `Check ${a} vs ${b} against ${first} and ${second}.`,
        compare: { left: { label: 'This pair', value: `${a} and ${b}` }, right: { label: 'Tracked pair', value: `${first} and ${second}` },
          op: meets ? '=' : '≠', verdict: meets ? 'Same two players, so they meet this round.' : 'Not the tracked pair, so keep checking.' } })
      if (meets) {
        found.push(round)
        push({ phase: 'meet', activeLine: 8, pythonLine: 11, round, row: [...row], pairs,
          why: 'The meeting round is recorded, and the search stops along this branch.',
          message: `Players ${first} and ${second} meet in round ${round}.` })
        return
      }
    }
    if (m < 2) return

    const options = Array.from({ length: k }, (_, i) => {
      const a = row[i], b = row[m - 1 - i]
      if (a === first || a === second) return [i]
      if (b === first || b === second) return [m - 1 - i]
      return [i, m - 1 - i]
    })
    const free = options.filter(o => o.length === 2).length
    for (let mask = 0; mask < 2 ** free; mask++) {
      let bit = 0
      const kept = options.map(o => (o.length === 1 ? o[0] : o[(mask >> bit++) & 1]))
      if (m % 2) kept.push(k)
      kept.sort((x, y) => x - y)
      const next = kept.map(i => row[i])
      push({ phase: 'choose', activeLine: 10, pythonLine: 17, round, row: [...row], pairs, next,
        why: 'Each free pair can go either way, and a tracked player must win to keep the meeting possible.',
        message: `Round ${round}: next row is ${next.join(', ')}.` })
      play(next, round + 1)
    }
  }

  play(players, 1)
  const result = [Math.min(...found), Math.max(...found)]
  push({ phase: 'done', activeLine: 4, pythonLine: 20, round: 0, row: players, pairs: [], next: null,
    why: 'Every branch has been explored, so the smallest and largest recorded rounds are the answer.',
    message: `Earliest round ${result[0]}, latest round ${result[1]}.` })
  return { input: { n, first, second }, result, frames }
}

// Same answer as the trace, without the frame list.
export function earliestAndLatest(n, first, second) {
  return buildTrace({ n, first, second }).result
}

export const code = [
  'function earliestAndLatest(n, first, second)',
  '  row ← players 1 to n; found ← empty list',
  '  play(row, round 1)',
  '  return [min(found), max(found)]',
  'function play(row, round)',
  '  pairs ← each player at position i with the mirror player at m − 1 − i',
  '  for each pair (a, b)',
  '    if {a, b} is the tracked pair then add round to found and return',
  '  if row has fewer than 2 players then return',
  '  for each winner choice (tracked players always win; the middle player advances)',
  '    play(next row, round + 1)',
].map((text, index) => ({ line: index + 1, text }))

export const python = `from itertools import product

def earliest_and_latest(n, first, second):
    found = []
    def play(row, round_no):
        m = len(row)
        k = m // 2
        pairs = [(row[i], row[m - 1 - i]) for i in range(k)]
        for a, b in pairs:
            if {a, b} == {first, second}:
                found.append(round_no)
                return
        if m < 2:
            return
        options = [[i] if row[i] in (first, second) else [m - 1 - i] if row[m - 1 - i] in (first, second) else [i, m - 1 - i] for i in range(k)]
        for picks in product(*options):
            kept = sorted(list(picks) + ([k] if m % 2 else []))
            play([row[i] for i in kept], round_no + 1)
    play(list(range(1, n + 1)), 1)
    return [min(found), max(found)]
`
