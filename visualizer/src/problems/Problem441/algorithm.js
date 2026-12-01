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
  const push = (phase, activeLine, message, why, compare = null) =>
    frames.push({ phase, activeLine, message, why, compare, n, stairs, remaining, used: n - remaining })

  push('init', 2, `Start with ${n} coins and 0 complete rows.`,
    `We do this step and repeat it until the next row no longer fits in the coins left. Here we start with 0 rows and all ${n} coins.`)
  push('init', 3, `Remaining coins: ${remaining}.`, `Remaining starts as the full ${n} coins, because no coin has been placed yet.`)
  while (true) {
    const needed = stairs + 1
    const enough = remaining >= needed
    push('check', 4, `Next row needs ${needed} coins; ${remaining} remain.`,
      enough
        ? `Row ${needed} needs ${needed} coins, and ${remaining} are left, so the row fits and we build it.`
        : `Row ${needed} needs ${needed} coins, but only ${remaining} are left. The row is incomplete, so we stop.`,
      { left: { label: 'Coins left', value: remaining }, right: { label: 'Coins for next row', value: needed }, op: '>=', verdict: enough ? 'Enough coins: build the row.' : 'Not enough: stop.' })
    if (!(remaining >= stairs + 1)) {
      push('done', 7, `Done: ${stairs} complete rows.`,
        `The loop stops here because the next row needs ${needed} coins and only ${remaining} remain. The ${stairs} rows already built are complete, and the leftover ${remaining} coins do not make another full row.`)
      break
    }
    stairs += 1
    push('add_stair', 5, `Count row ${stairs} as complete.`, `Row ${stairs} is full, so it counts as one complete row. The count moves from ${stairs - 1} to ${stairs}.`)
    remaining -= stairs
    push('use_coins', 6, `Row ${stairs} uses ${stairs} coins; ${remaining} left over.`,
      `Row ${stairs} takes ${stairs} coins out of the pile, leaving ${remaining}. Those are the coins available for the next row.`)
  }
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
