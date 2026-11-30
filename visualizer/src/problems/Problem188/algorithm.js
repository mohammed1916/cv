// Best Time to Buy and Sell Stock IV: at most k buy-then-sell pairs, one share held at a time.
// Official limits (local archive): 1 <= k <= 100, 1 <= prices.length <= 1000, 0 <= price <= 1000.
// Visual limit: the teaching trace stores full DP rows per frame, so it shows up to 64 prices.
// k = 0 is accepted only because the boundary preset "No transactions" uses it (solver extension).

export const VISUAL_MAX_PRICES = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Read k and the daily prices, then decide which method applies.' },
  { id: 'shortcut', label: 'Unlimited shortcut', description: 'When k is at least half the number of days, every rise between neighbouring days can be taken.' },
  { id: 't-init', label: 'New transaction row', description: 'Start row t. best holds the largest value of dp[t-1][j] - prices[j] seen so far.' },
  { id: 'fill', label: 'Fill cell', description: 'Update best with the buy on day i-1, then keep the better of skipping day i or selling on day i.' },
  { id: 'done', label: 'Complete', description: 'Return dp[k][n-1], the best profit with at most k transactions.' },
]

export const code = [
  'FUNCTION maxProfit(k, prices)',
  '  n ← length(prices)',
  '  IF n < 2 OR k = 0 THEN RETURN 0',
  '  IF k ≥ floor(n / 2) THEN RETURN the sum of every rise between neighbouring days',
  '  dp ← (k+1) rows of n zeros',
  '  FOR t FROM 1 TO k',
  '    best ← -prices[0]',
  '    FOR i FROM 1 TO n-1',
  '      best ← max(best, dp[t-1][i-1] - prices[i-1])',
  '      dp[t][i] ← max(dp[t][i-1], prices[i] + best)',
  '  RETURN dp[k][n-1]',
]

export const python = `def maxProfit(k, prices):
    n = len(prices)
    if n < 2 or k == 0:
        return 0
    if k >= n // 2:
        return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, n))
    dp = [[0] * n for _ in range(k + 1)]
    for t in range(1, k + 1):
        best = -prices[0]
        for i in range(1, n):
            best = max(best, dp[t - 1][i - 1] - prices[i - 1])
            dp[t][i] = max(dp[t][i - 1], prices[i] + best)
    return dp[k][n - 1]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13 }

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"k": 2, "prices": [3, 2, 6, 5]}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object with k and prices.')
  const { k, prices } = data
  if (!Number.isInteger(k) || k < 0 || k > 100) throw new Error('k must be an integer from 0 to 100.')
  if (!Array.isArray(prices) || prices.length < 1) throw new Error('prices must be a non-empty array.')
  if (prices.length > VISUAL_MAX_PRICES) throw new Error(`This teaching trace shows up to ${VISUAL_MAX_PRICES} prices (visual limit; the official limit is 1000).`)
  if (!prices.every(p => Number.isInteger(p) && p >= 0 && p <= 1000)) throw new Error('Each price must be an integer from 0 to 1000.')
  return { k, prices: [...prices] }
}

export function buildTrace({ k, prices }) {
  const n = prices.length
  const input = { k, prices: [...prices] }
  const frames = []
  const frozenPrices = Object.freeze([...prices])
  const push = fields => frames.push({
    k, n, prices: frozenPrices, mode: 'dp', t: -1, i: -1, best: null, profit: null,
    doneRows: [], curRow: null, result: null, why: null, compare: null, ...fields,
  })
  const floorHalf = Math.floor(n / 2)

  if (n < 2 || k === 0) {
    push({
      mode: 'trivial', phase: 'init', activeLine: 2,
      why: `We do this step and repeat it until the last day is read or the last transaction row is filled. Here n = ${n} and k = ${k}, so there is nothing to trade: we check whether at least two days exist and whether k is zero.`,
      compare: { left: { label: 'Days n', value: n }, right: { label: 'Need at least', value: 2 }, op: n < 2 ? '<' : '>=', verdict: n < 2 ? 'Fewer than two days, so no pair can exist.' : 'Two days exist, so the k = 0 check decides.' },
      message: `n = ${n}, k = ${k}: no buy-then-sell pair can profit.`,
    })
    push({
      mode: 'trivial', phase: 'done', activeLine: 3, result: 0,
      why: `The loop stops here because the early return fires: with n = ${n} or k = ${k} no profitable pair exists, so the answer is 0.`,
      message: 'Done. Profit 0.',
    })
    return { input, result: 0, frames }
  }

  if (k >= floorHalf) {
    push({
      mode: 'greedy', phase: 'init', activeLine: 2,
      why: `We do this step and repeat it until every day has been read once. Here the cap is checked first: k = ${k} against ${floorHalf} = floor(${n} / 2).`,
      compare: { left: { label: 'k', value: k }, right: { label: 'floor(n / 2)', value: floorHalf }, op: '>=', verdict: 'k is large enough, so the transaction cap never binds and the shortcut applies.' },
      message: `n = ${n}, k = ${k} ≥ ${floorHalf}: the cap never binds.`,
    })
    let profit = 0
    push({ mode: 'greedy', phase: 'shortcut', activeLine: 4, i: 0, profit, why: `The running total starts at ${profit} before any day pair is compared.`, message: 'Start the running total at 0.' })
    for (let i = 1; i < n; i++) {
      const rise = Math.max(0, prices[i] - prices[i - 1])
      profit += rise
      push({
        mode: 'greedy', phase: 'shortcut', activeLine: 4, i, profit,
        why: rise > 0
          ? `Day ${i} is ${prices[i]} and day ${i - 1} is ${prices[i - 1]}, so the price rose by ${rise}. The rise is added to the total, giving ${profit}.`
          : `Day ${i} is ${prices[i]} and day ${i - 1} is ${prices[i - 1]}, so there is no rise. Nothing is added and the total stays ${profit}.`,
        compare: { left: { label: `Day ${i}`, value: prices[i] }, right: { label: `Day ${i - 1}`, value: prices[i - 1] }, op: rise > 0 ? '>' : '<=', verdict: rise > 0 ? 'Higher, so the rise is taken.' : 'Not higher, so nothing is added.' },
        message: rise > 0
          ? `Rise ${prices[i - 1]} → ${prices[i]}: add ${rise}, total ${profit}.`
          : `${prices[i - 1]} → ${prices[i]} is not a rise: total stays ${profit}.`,
      })
    }
    push({
      mode: 'greedy', phase: 'done', activeLine: 4, i: n - 1, profit, result: profit,
      why: `The loop stops here because every day pair from 1 to ${n - 1} has been checked. The total ${profit} is the answer.`,
      message: `Done. Profit ${profit}.`,
    })
    return { input, result: profit, frames }
  }

  // Each completed row is frozen once, so frames can share it without aliasing mutable state.
  const rows = [Object.freeze(new Array(n).fill(0))]
  push({
    phase: 'init', activeLine: 5, doneRows: rows.slice(),
    why: `We do this step and repeat it once for each transaction count t from 1 to ${k}, filling one row per count. Here row 0 is all zeros because zero transactions earn nothing.`,
    message: `Allocate dp with ${k + 1} rows of ${n} zeros.`,
  })

  for (let t = 1; t <= k; t++) {
    const prev = rows[t - 1]
    const cur = new Array(n).fill(null)
    cur[0] = 0
    let best = -prices[0]
    push({
      phase: 't-init', activeLine: 7, t, i: 0, best, doneRows: rows.slice(), curRow: cur.slice(),
      why: `Row ${t} starts a new transaction budget. The best value starts at -${prices[0]}, which is buying on day 0 at price ${prices[0]}.`,
      message: `t=${t}: best = -prices[0] = ${best}.`,
    })
    for (let i = 1; i < n; i++) {
      const candidate = prev[i - 1] - prices[i - 1]
      const oldBest = best
      best = Math.max(best, candidate)
      push({
        phase: 'fill', activeLine: 9, t, i, best, doneRows: rows.slice(), curRow: cur.slice(),
        why: `On day ${i}, the buy can happen on day ${i - 1}. Using ${t - 1} earlier transactions, that buy scores ${candidate}. We keep it only if it beats the best so far, ${oldBest}.`,
        compare: { left: { label: 'Best so far', value: oldBest }, right: { label: `Buy on day ${i - 1}`, value: candidate }, op: candidate > oldBest ? '<' : '>=', verdict: candidate > oldBest ? 'The new buy is better, so best moves up.' : 'The old best is still better, so best stays.' },
        message: `t=${t}, i=${i}: best = max(${oldBest}, dp[${t - 1}][${i - 1}] - prices[${i - 1}]) = max(${oldBest}, ${candidate}) = ${best}.`,
      })
      cur[i] = Math.max(cur[i - 1], prices[i] + best)
      push({
        phase: 'fill', activeLine: 10, t, i, best, doneRows: rows.slice(), curRow: cur.slice(),
        why: `Day ${i} has two options: skip it and keep ${cur[i - 1]}, or sell it at ${prices[i]} with the best buy, which gives ${prices[i]} + ${best} = ${prices[i] + best}. The cell keeps the larger one.`,
        compare: { left: { label: `Skip day ${i}`, value: cur[i - 1] }, right: { label: `Sell on day ${i}`, value: prices[i] + best }, op: prices[i] + best > cur[i - 1] ? '<' : '>=', verdict: prices[i] + best > cur[i - 1] ? 'Selling today is better, so the cell takes it.' : 'Skipping is at least as good, so the cell keeps the earlier value.' },
        message: `dp[${t}][${i}] = max(dp[${t}][${i - 1}], prices[${i}] + best) = max(${cur[i - 1]}, ${prices[i]} + ${best}) = ${cur[i]}.`,
      })
    }
    rows.push(Object.freeze(cur))
  }

  const result = rows[k][n - 1]
  push({
    phase: 'done', activeLine: 11, t: k, i: n - 1, doneRows: rows.slice(), curRow: null, result,
    why: `The loop stops here because every row from 1 to ${k} is complete. The last cell of row ${k} holds the best profit with at most ${k} transactions: ${result}.`,
    message: `Done. dp[${k}][${n - 1}] = ${result}.`,
  })
  return { input, result, frames }
}
