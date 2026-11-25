// Subtract-and-build: place rows 1, 2, 3, ... while enough coins remain for the next full row.
// Official constraint (verified against the recovered statement): 1 <= n <= 2^31 - 1.
// The zero-coin preset is kept as a boundary example outside that range; the solver accepts it.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set stairs to 0 and remaining to all n coins.' },
  { id: 'check', label: 'Check next row', description: 'The next row needs stairs + 1 coins. Build it only if that many coins remain.' },
  { id: 'add_stair', label: 'Add row', description: 'Count one more complete row.' },
  { id: 'use_coins', label: 'Spend coins', description: 'Spend the coins that row uses; the rest carry over.' },
  { id: 'done', label: 'Complete', description: 'Return the number of complete rows.' },
]

export function parseInput(text) {
  const raw = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^\d+$/.test(raw)) throw new Error('n must be a whole number.')
  const n = Number(raw)
  if (n > 2 ** 31 - 1) throw new Error('n must be at most 2^31 - 1.')
  return n
}

export function buildTrace(n) {
  const frames = []
  let stairs = 0
  let remaining = n
  const push = (phase, activeLine, message) =>
    frames.push({ phase, activeLine, message, n, stairs, remaining, used: n - remaining })

  push('init', 2, `Start with ${n} coins and 0 complete rows.`)
  push('init', 3, `Remaining coins: ${remaining}.`)
  while (true) {
    push('check', 4, `Next row needs ${stairs + 1} coins; ${remaining} remain.`)
    if (!(remaining >= stairs + 1)) break
    stairs += 1
    push('add_stair', 5, `Count row ${stairs} as complete.`)
    remaining -= stairs
    push('use_coins', 6, `Row ${stairs} uses ${stairs} coins; ${remaining} left over.`)
  }
  push('done', 7, `Done: ${stairs} complete rows.`)
  return { input: n, result: stairs, frames }
}

export const code = [
  'FUNCTION arrangeCoins(n)',
  '  stairs ← 0',
  '  remaining ← n',
  '  WHILE remaining ≥ stairs + 1',
  '    stairs ← stairs + 1',
  '    remaining ← remaining − stairs',
  '  RETURN stairs',
]

export const python = `def arrange_coins(n):
    stairs = 0
    remaining = n
    while remaining >= stairs + 1:
        stairs += 1
        remaining -= stairs
    return stairs`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
