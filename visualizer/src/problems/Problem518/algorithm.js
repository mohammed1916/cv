// Unbounded coin counting with a 1-D table. Coins are processed one denomination at a time, in
// increasing amount order, so each coin can be reused and different coin orders are not counted twice.

export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Create dp[0..amount] of zeros and mark dp[0] = 1, the empty combination.' },
  { id: 'coin', label: 'Take coin', description: 'Process the next denomination; all combinations so far may be extended with it.' },
  { id: 'combine', label: 'Extend amounts', description: 'dp[a] gains the ways that end with this coin: dp[a - coin] ways to make a - coin.' },
  { id: 'done', label: 'Complete', description: 'dp[amount] counts the combinations that use the given coins.' },
]

// Input is JSON such as {"amount":24,"coins":[2,3,7]}.
// Official constraints (unverified against raw statement): 0 <= amount <= 5000, 1 <= coins.length <= 300,
// 1 <= coin <= 5000, and coins are distinct. Visual limit: amount at most 40 and at most 8 coins.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON such as {"amount":24,"coins":[2,3,7]}.')
  }
  const { amount, coins } = parsed ?? {}
  if (!Number.isInteger(amount) || amount < 0) throw new Error('amount must be a non-negative integer.')
  if (!Array.isArray(coins) || coins.length === 0) throw new Error('coins must be a non-empty array.')
  if (!coins.every(coin => Number.isInteger(coin) && coin >= 1)) throw new Error('Each coin must be a positive integer.')
  if (new Set(coins).size !== coins.length) throw new Error('Coins must be distinct.')
  if (amount > VISUAL_LIMIT) throw new Error(`Visual limit: amount at most ${VISUAL_LIMIT} is drawn.`)
  if (coins.length > 8) throw new Error('Visual limit: at most 8 coins are drawn.')
  return { amount, coins: [...coins] }
}

export function buildTrace({ amount, coins }) {
  const frames = []
  const dp = new Array(amount + 1).fill(0)
  const push = fields => frames.push({ coinIndex: -1, coin: null, a: -1, dp: [...dp], why: '', compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: `We fill a table for every amount from 0 to ${amount}, then repeat one step per coin until the coins run out. Every entry starts at zero because no combination has been counted yet.`,
    message: `Create dp[0..${amount}] filled with zeros.` })
  dp[0] = 1
  push({ phase: 'init', activeLine: 3, why: 'The empty selection is the one way to make amount 0, so dp[0] starts at 1. Later amounts add to it.',
    message: 'dp[0] = 1: exactly one way (use no coins) makes amount 0.' })

  coins.forEach((coin, coinIndex) => {
    push({ phase: 'coin', activeLine: 4, coin, coinIndex, why: `Coin ${coin} is the next denomination. Any amount from ${coin} upward can now end with one more ${coin}, so this coin updates the table once from left to right.`,
      message: `Process coin ${coin}. Every amount from ${coin} up can use it.` })
    for (let a = coin; a <= amount; a++) {
      const before = dp[a]
      const added = dp[a - coin]
      dp[a] += added
      push({ phase: 'combine', activeLine: 6, coin, coinIndex, a,
        why: `Amount ${a} can end with a ${coin}. The ways to make ${a - coin} already include the coins before this one, so adding dp[${a - coin}] = ${added} counts the new combinations for ${a}.`,
        compare: { left: { label: 'Amount', value: a }, right: { label: 'Coin', value: coin }, op: '>=', verdict: `${a} is at least ${coin}, so this coin fits and the update runs.` },
        message: `dp[${a}] = ${before} + dp[${a - coin}] = ${before} + ${added} = ${dp[a]}.` })
    }
    push({ phase: 'combine', activeLine: 5, coin, coinIndex, a: amount,
      why: `The loop stops here because the next amount would pass ${amount}. Coin ${coin} is finished, so the table moves on to the next denomination.`,
      compare: { left: { label: 'Next amount', value: amount + 1 }, right: { label: 'Target', value: amount }, op: '>', verdict: 'Past the target, so the inner loop stops.' },
      message: `Coin ${coin} is finished. The inner loop stops after amount ${amount}.` })
  })

  push({ phase: 'done', activeLine: 7, coin: null, coinIndex: coins.length, a: amount,
    why: `The loop stops here because all ${coins.length} coin${coins.length === 1 ? '' : 's'} have been processed. dp[${amount}] now counts every combination that makes ${amount}.`,
    message: `Done. ${dp[amount]} combination${dp[amount] === 1 ? '' : 's'} make ${amount}.` })
  return { input: { amount, coins }, result: dp[amount], frames }
}

export const code = [
  'FUNCTION change(amount, coins)',
  '  dp ← array of amount + 1 zeros',
  '  dp[0] ← 1',
  '  FOR EACH coin IN coins',
  '    FOR a FROM coin TO amount',
  '      dp[a] ← dp[a] + dp[a - coin]',
  '  RETURN dp[amount]',
]

export const python = `def change(amount, coins):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]
    return dp[amount]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
