// Three-state DP over days. hold[i] is the best profit on day i while holding a share, and
// sold[i] is the best profit on day i having just sold. A buy on day i must come after a sale
// on day i-2 or earlier, because the day after a sale is the cooldown day.
//
// Constraints (checked against local-reference/leetcode/raw/best-time-to-buy-and-sell-stock-with-cooldown.json):
// 1 <= prices.length <= 5000, 0 <= prices[i] <= 1000. Only one share may be held at a time.
// VISUAL LIMIT: each frame copies the hold and sold arrays, so the trace accepts at most
// VISUAL_LIMIT_DAYS prices. The solver itself has no such limit.

export const VISUAL_LIMIT_DAYS = 200

export const phases = [
  { id: 'init', label: 'Day 0', description: 'Buying on day 0 costs prices[0]. Nothing has been sold, so sold[0] is 0.' },
  { id: 'buy', label: 'Hold update', description: 'hold[i] keeps yesterday\'s hold or buys today, using sold[i-2] (cooldown) when it exists.' },
  { id: 'sell', label: 'Sold update', description: 'sold[i] keeps yesterday\'s sold or sells today, using the hold from yesterday.' },
  { id: 'trivial', label: 'Too short', description: 'With at most one day, no completed sale is possible.' },
  { id: 'done', label: 'Complete', description: 'The last sold value is the best profit with cooldown.' },
]

export function parseInput(text) {
  let prices
  try {
    prices = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of prices, such as [1, 3, 2].')
  }
  if (!Array.isArray(prices) || prices.length < 1 || prices.length > 5000) throw new Error('Enter between 1 and 5000 prices.')
  if (!prices.every(price => Number.isInteger(price) && price >= 0 && price <= 1000)) {
    throw new Error('Each price must be an integer from 0 to 1000.')
  }
  if (prices.length > VISUAL_LIMIT_DAYS) throw new Error(`Visual limit: this trace shows at most ${VISUAL_LIMIT_DAYS} days.`)
  return [...prices]
}

export function buildTrace(prices) {
  const n = prices.length
  const hold = Array(n).fill(null)
  const sold = Array(n).fill(null)
  const frames = []
  const snap = (phase, activeLine, day, message, reads = [], result = null, why = '', compare = null) => frames.push({
    phase, activeLine, message, day, reads, result, why, compare,
    prices: [...prices],
    hold: [...hold],
    sold: [...sold],
  })

  if (n <= 1) {
    snap('trivial', 3, 0, 'At most one day: no completed sale is possible, so the profit is 0.', [], 0,
      'We do this step for each day and repeat it until the last day is processed. Here there is at most one day, so no sale can finish and the check on the first line decides the answer.')
    snap('done', 8, 0, 'Return 0.', [], 0,
      'The function stops here because the length check already settled the answer. There is no profit to earn, so it returns 0.')
    return { input: prices, result: 0, frames }
  }

  hold[0] = -prices[0]
  sold[0] = 0
  snap('init', 4, 0, `Day 0: buying at ${prices[0]} gives hold[0] = ${hold[0]}; nothing is sold yet, so sold[0] = 0.`,
    [{ array: 'hold', index: 0 }, { array: 'sold', index: 0 }], null,
    'We do this step for each day and repeat it until the last day is processed. On day 0, buying at the first price gives a holding value of minus that price, and nothing has been sold yet, so the sold value starts at 0.')
  for (let i = 1; i < n; i++) {
    const beforeYesterday = i >= 2 ? sold[i - 2] : 0
    hold[i] = Math.max(hold[i - 1], beforeYesterday - prices[i])
    const buyNow = beforeYesterday - prices[i]
    snap('buy', 6, i, `Day ${i} (price ${prices[i]}): hold[${i}] = max(${hold[i - 1]}, ${beforeYesterday} - ${prices[i]}) = ${hold[i]}.`,
      [{ array: 'hold', index: i - 1 }, ...(i >= 2 ? [{ array: 'sold', index: i - 2 }] : [])], null,
      `On day ${i} we can keep yesterday's holding of ${hold[i - 1]}, or buy at ${prices[i]}. Buying uses the sale from two days back (${beforeYesterday}) because yesterday is the cooldown day, which gives ${buyNow}.`,
      { left: { label: 'Keep holding', value: hold[i - 1] }, right: { label: 'Buy today', value: buyNow }, op: hold[i - 1] >= buyNow ? '>=' : '<',
        verdict: hold[i - 1] >= buyNow ? 'Keeping the old holding is at least as good, so hold stays.' : 'Buying today is better, so hold changes to the buy value.' })
    sold[i] = Math.max(sold[i - 1], hold[i - 1] + prices[i])
    const sellNow = hold[i - 1] + prices[i]
    snap('sell', 7, i, `Day ${i}: sold[${i}] = max(${sold[i - 1]}, ${hold[i - 1]} + ${prices[i]}) = ${sold[i]}.`,
      [{ array: 'sold', index: i - 1 }, { array: 'hold', index: i - 1 }], null,
      `Selling today at ${prices[i]} while holding from yesterday gives ${sellNow}. We compare that with the best sale so far, ${sold[i - 1]}, and keep the larger.`,
      { left: { label: 'Keep last sale', value: sold[i - 1] }, right: { label: 'Sell today', value: sellNow }, op: sold[i - 1] >= sellNow ? '>=' : '<',
        verdict: sold[i - 1] >= sellNow ? 'The earlier sale is at least as good, so sold stays.' : 'Selling today is better, so sold changes.' })
  }
  snap('done', 8, n - 1, `Return sold[${n - 1}] = ${sold[n - 1]}.`, [{ array: 'sold', index: n - 1 }], sold[n - 1],
    `The loop stops here because every day from 1 to ${n - 1} has been processed. The last sold value, ${sold[n - 1]}, is the best profit with cooldown.`)
  return { input: prices, result: sold[n - 1], frames }
}

export const code = [
  'FUNCTION maxProfit(prices)',
  '  n ← length(prices)',
  '  IF n ≤ 1 THEN RETURN 0',
  '  hold[0] ← −prices[0]; sold[0] ← 0',
  '  FOR i ← 1 TO n − 1',
  '    hold[i] ← max(hold[i−1], sold[i−2] − prices[i])   (sold[−1] counts as 0)',
  '    sold[i] ← max(sold[i−1], hold[i−1] + prices[i])',
  '  RETURN sold[n − 1]',
]

export const python = `def maxProfit(prices):
    n = len(prices)
    if n <= 1:
        return 0
    hold = [0] * n
    sold = [0] * n
    hold[0] = -prices[0]
    for i in range(1, n):
        before_yesterday = sold[i - 2] if i >= 2 else 0
        hold[i] = max(hold[i - 1], before_yesterday - prices[i])
        sold[i] = max(sold[i - 1], hold[i - 1] + prices[i])
    return sold[n - 1]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 7, 5: 8, 6: 10, 7: 11, 8: 12 }
