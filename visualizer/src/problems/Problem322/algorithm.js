// Bottom-up DP: dp[a] is the fewest coins that make amount a. Coins may be reused.
export const MAX_VISUAL_AMOUNT = 50
export const MAX_VISUAL_COINS = 8

export const phases = [
  { id: 'init', label: 'Start', description: 'Set dp[0] = 0 (zero coins for amount 0) and every other entry to infinity (not yet reachable).' },
  { id: 'outer', label: 'Next amount', description: 'Compute dp[a], the fewest coins for amount a.' },
  { id: 'check_coin', label: 'Try coin', description: 'Test whether the coin fits: it must not exceed the current amount.' },
  { id: 'update', label: 'Update dp[a]', description: 'Use dp[a − c] + 1 if it is smaller than the current dp[a].' },
  { id: 'done', label: 'Complete', description: 'Return dp[amount], or -1 when it is still infinity.' },
]

// Input is JSON: { "coins": [positive integers], "amount": non-negative integer }.
// The visual limits are authored for the teaching table; the official bounds are not verified here.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "coins": [positive integers], "amount": integer }.')
  }
  if (!data || !Array.isArray(data.coins) || !data.coins.every(coin => Number.isInteger(coin) && coin > 0)) {
    throw new Error('coins must be an array of positive integers.')
  }
  if (!Number.isInteger(data.amount) || data.amount < 0) throw new Error('amount must be a non-negative integer.')
  if (data.amount > MAX_VISUAL_AMOUNT) throw new Error(`Visual limit: amount at most ${MAX_VISUAL_AMOUNT} keeps the table readable.`)
  if (data.coins.length > MAX_VISUAL_COINS) throw new Error(`Visual limit: at most ${MAX_VISUAL_COINS} coin types.`)
  return { coins: [...data.coins], amount: data.amount }
}

const shown = value => (value === Infinity ? '∞' : value)

export function buildTrace({ coins, amount }) {
  const frames = []
  const dp = Array(amount + 1).fill(Infinity)
  dp[0] = 0
  const base = { coins: [...coins], amount, a: null, coinIndex: null, coin: null, before: null, candidate: null, improved: false, result: null }
  const snapshot = fields => ({ ...base, dp: [...dp], ...fields })

  frames.push(snapshot({ phase: 'init', activeLine: 3, why: 'Amount 0 needs no coins, so dp[0] is 0. Every other amount starts as unreachable until a coin reaches it.', message: 'Initialize dp[0] = 0 (zero coins for amount 0). Every other entry is ∞.' }))

  for (let a = 1; a <= amount; a += 1) {
    frames.push(snapshot({ phase: 'outer', activeLine: 4, a, why: `Amount ${a} depends only on smaller amounts, which are already final, so it can be computed now.`, message: `Compute dp[${a}], the fewest coins that make amount ${a}.` }))
    for (let ci = 0; ci < coins.length; ci += 1) {
      const c = coins[ci]
      const fits = c <= a
      frames.push(snapshot({ phase: 'check_coin', activeLine: 6, a, coinIndex: ci, coin: c,
        compare: { left: { label: 'coin', value: c }, right: { label: 'amount', value: a }, op: '≤', verdict: fits ? 'coin fits' : 'coin too big' },
        why: fits ? `Coin ${c} can be used for amount ${a} because it does not overshoot.` : `Coin ${c} is larger than amount ${a}, so it cannot be the last coin used here.`,
        message: `Try coin ${c}: is ${c} ≤ ${a}? ${fits ? 'Yes.' : 'No, skip it.'}` }))
      if (!fits) continue
      const before = dp[a]
      const candidate = dp[a - c] + 1
      if (candidate < before) dp[a] = candidate
      frames.push(snapshot({ phase: 'update', activeLine: 7, a, coinIndex: ci, coin: c, before, candidate, improved: candidate < before,
        compare: { left: { label: `dp[${a - c}] + 1`, value: shown(candidate) }, right: { label: `dp[${a}]`, value: shown(before) }, op: '<', verdict: candidate < before ? 'new count is fewer' : 'keep current' },
        why: candidate < before ? `Using coin ${c} gives ${shown(candidate)} coins, fewer than the ${shown(before)} known so far, so dp[${a}] improves.` : `Using coin ${c} gives ${shown(candidate)} coins, which is not fewer than ${shown(before)}, so dp[${a}] stays.`,
        message: `dp[${a}] = min(${shown(before)}, dp[${a - c}] + 1) = min(${shown(before)}, ${shown(dp[a - c])} + 1) = ${shown(dp[a])}.` }))
    }
  }

  const result = dp[amount] === Infinity ? -1 : dp[amount]
  frames.push(snapshot({ phase: 'done', activeLine: result === -1 ? 8 : 9, a: amount, result,
    why: result === -1 ? `dp[${amount}] never left infinity, so no coin combination reaches the amount.` : `dp[${amount}] holds the smallest count found over all coins, so it is the answer.`,
    message: result === -1 ? `dp[${amount}] is still ∞, so the amount cannot be made. Return -1.` : `dp[${amount}] = ${result}. Return ${result}.` }))
  return { input: { coins, amount }, result, frames }
}

export const code = [
  'FUNCTION coinChange(coins, amount)',
  '  dp ← array of amount + 1 entries, all ∞',
  '  dp[0] ← 0',
  '  FOR a FROM 1 TO amount',
  '    FOR EACH c IN coins',
  '      IF c ≤ a THEN',
  '        dp[a] ← min(dp[a], dp[a − c] + 1)',
  '  IF dp[amount] = ∞ THEN RETURN −1',
  '  RETURN dp[amount]',
]

export const python = `def coin_change(coins, amount):
    INF = float('inf')
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 9 }
