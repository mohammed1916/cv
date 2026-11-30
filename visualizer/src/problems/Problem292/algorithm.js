// Nim with at most three stones per turn: positions that are multiples of four are losing.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with the stone count n and the rule that each turn removes 1 to 3 stones.' },
  { id: 'group', label: 'Remainder', description: 'Split the stones into groups of four; the remainder decides the first move.' },
  { id: 'done', label: 'Complete', description: 'Return whether the first player can force a win.' },
]

// Official constraint (checked against the local statement): 1 <= n <= 2^31 - 1.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Enter the number of stones as a whole number.')
  const n = Number(trimmed)
  if (n < 1 || n > 2 ** 31 - 1) throw new Error('The stone count must be between 1 and 2^31 - 1.')
  return n
}

export function buildTrace(n) {
  const remainder = n % 4
  const win = remainder !== 0
  const frames = []
  const base = { n, remainder: null, groups: Math.floor(n / 4), take: null, result: null }
  frames.push({ ...base, phase: 'init', activeLine: 1, compare: null,
    why: `We do one remainder check and stop straight away, because the answer depends only on ${n} mod 4. No move has been made yet.`,
    message: `Start with ${n} stone(s). Each turn removes 1 to 3.` })
  frames.push({ ...base, remainder, phase: 'group', activeLine: 2, compare: null,
    why: `Dividing ${n} by four gives ${Math.floor(n / 4)} full group(s) and a leftover of ${remainder}. Only that leftover decides the first move.`,
    message: `${n} = ${Math.floor(n / 4)} full group(s) of four plus ${remainder}.` })
  frames.push({ ...base, remainder, take: win ? remainder : null, phase: 'done', activeLine: 3, result: win,
    compare: { left: { label: 'Remainder', value: remainder }, right: { label: 'Losing remainder', value: 0 }, op: '≠', verdict: win ? 'Not zero, so the first player can win.' : 'Zero, so the first player cannot force a win.' },
    why: win
      ? `The function returns here because the remainder ${remainder} is not zero. Taking ${remainder} now leaves a multiple of four for the opponent.`
      : 'The function returns here because the remainder is zero. Every move of 1 to 3 leaves the opponent a pile that the opponent can answer back to a multiple of four.',
    message: win
      ? `Remainder ${remainder} is not zero: take ${remainder} now, leaving a multiple of four for the opponent.`
      : `Remainder 0: every move of 1 to 3 leaves 1 to 3 more than a multiple of four for the opponent to reduce.` })
  return { input: n, result: win, frames }
}

export const code = [
  'FUNCTION canWinNim(n)',
  '  remainder ← n mod 4',
  '  RETURN remainder ≠ 0',
]

export const python = `def can_win_nim(n):
    remainder = n % 4
    return remainder != 0`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3 }
