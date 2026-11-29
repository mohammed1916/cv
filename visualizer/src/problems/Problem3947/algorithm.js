// Reading used here: buying a copy of type s may grant one free copy of a different type t when factor[t] is a
// multiple of factor[s]. Each ordered pair (s, t) grants at most once, so type s can grant to at most d[s] types,
// and c purchased copies of s grant min(c, d[s]) free copies. A grant needs a purchased copy, and free copies grant nothing.
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with budget and types.')
  const { budget, types } = input
  if (!Number.isInteger(budget) || budget < 0 || budget > 30) throw new Error('budget is an integer from 0 to 30.')
  if (!Array.isArray(types) || types.length < 1 || types.length > 6) throw new Error('types lists 1 to 6 [price, factor] pairs.')
  for (const t of types) {
    if (!Array.isArray(t) || t.length !== 2 || !Number.isInteger(t[0]) || t[0] < 1 || t[0] > 9 || !Number.isInteger(t[1]) || t[1] < 1 || t[1] > 12) {
      throw new Error('Each type is [price 1 to 9, factor 1 to 12].')
    }
  }
  return { budget, types }
}

export function grantCounts(types) {
  return types.map(([, factor], s) => types.filter(([, f], t) => t !== s && f % factor === 0).length)
}

// Knapsack over the budget. For each type, the first d copies are worth two (the copy and its grant) and any further
// copies are worth one. The first kind is 0/1 items, the second is unbounded.
export function buildTrace({ budget, types }) {
  const frames = []
  const dp = Array(budget + 1).fill(0)
  const d = grantCounts(types)
  const snap = extra => ({ dp: dp.slice(), ...extra })
  frames.push(snap({ pythonLine: PY('dp = [0]'), phase: 'start', activeLine: L('dp = zeros for each budget'), type: -1, grants: null, value: null, message: `The budget is ${budget}, and no copies are bought yet.` }))
  types.forEach(([price, factor], s) => {
    frames.push(snap({ pythonLine: PY('for s, (price, factor)'), phase: 'type', activeLine: L('for each type s with price'), type: s, grants: d[s], price, value: null, message: `Type ${s} costs ${price} and has factor ${factor}. ${d[s]} other type${d[s] === 1 ? '' : 's'} can receive a grant from it.` }))
    // One comparison step per budget cell: the candidate from a copy against the best value already known there.
    const compareCell = (b, weight, line, pyLine, kind) => {
      const before = dp[b]
      const cand = dp[b - price] + weight
      dp[b] = Math.max(before, cand)
      const verdict = cand > before ? `Better, so the best at budget ${b} is now ${cand}.` : `Not better, so the best at budget ${b} stays ${before}.`
      frames.push(snap({ pythonLine: PY(pyLine), phase: 'compare', activeLine: L(line), type: s, grants: d[s], price, value: weight, cell: b, kind,
        why: `Copies of type ${s} cost ${price}, so budget ${b} can be reached from budget ${b - price}.`,
        compare: { left: { label: `Via budget ${b - price}`, value: cand }, right: { label: `Best so far at budget ${b}`, value: before }, op: cand > before ? '>' : '<=', verdict },
        message: verdict }))
    }
    for (let g = 0; g < d[s]; g += 1) {
      for (let b = budget; b >= price; b -= 1) compareCell(b, 2, 'repeat d times', 'dp[b] = max(dp[b], dp[b - price] + 2)', 'granted')
    }
    frames.push(snap({ pythonLine: PY('for _ in range(d)'), phase: 'granted', activeLine: L('repeat d times'), type: s, grants: d[s], price, value: 2, message: `Granted copies of type ${s} are worth two each.` }))
    for (let b = price; b <= budget; b += 1) compareCell(b, 1, 'for each budget from low to high', 'dp[b] = max(dp[b], dp[b - price] + 1)', 'plain')
    frames.push(snap({ pythonLine: PY('for b in range(price, budget + 1)'), phase: 'plain', activeLine: L('for each budget from low to high'), type: s, grants: d[s], price, value: 1, message: `Extra copies of type ${s} are worth one each. The best at budget ${budget} is now ${dp[budget]}.` }))
  })
  const answer = dp[budget]
  frames.push(snap({ pythonLine: PY('return dp[budget]'), phase: 'done', activeLine: L('if the best value is needed'), type: -1, grants: null, value: null, message: `The best total of bought and free copies is ${answer}.` }))
  return { input: { budget, types }, result: answer, frames }
}

export const code = `maximum purchased plus free copies within the budget
  dp = zeros for each budget from 0 to budget
  for each type s with price p and factor f
    d = number of other types whose factor is a multiple of f
    repeat d times: a copy worth two, used at most once each
      for each budget from high to low, improve dp using the copy
    for each budget from low to high: a copy worth one, may repeat
      improve dp using the copy
  if the best value is needed, return dp[budget]`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def max_items(budget, types):
    dp = [0] * (budget + 1)
    for s, (price, factor) in enumerate(types):
        d = sum(1 for t, (_, f) in enumerate(types) if t != s and f % factor == 0)
        for _ in range(d):
            for b in range(budget, price - 1, -1):
                dp[b] = max(dp[b], dp[b - price] + 2)
        for b in range(price, budget + 1):
            dp[b] = max(dp[b], dp[b - price] + 1)
    return dp[budget]
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}

// Scale solver for the official limits (up to 1e5 types, prices and budget up to 1e9).
// Relaxation: a type with d recipients is d "grant" items worth 2 (price p) plus unlimited "plain" items worth 1 at the
// cheapest price w. Any realisation of the relaxed choice has at least its value, so the optimum is the same.
// Taking the cheapest grant items first is optimal for a fixed count m, so the answer is the maximum over m of
//   f(m) = 2m + floor((budget - cost(m)) / w).
// Inside one price group f is monotone (up when p <= 2w, down when p >= 2w), so only the group's endpoints matter.
// Uses BigInt because counts and costs can exceed 2^53.
export function maxItemsFast({ budget, types }) {
  const cnt = new Map()
  for (const [, f] of types) cnt.set(f, (cnt.get(f) ?? 0) + 1)
  const maxFactor = Math.max(...types.map(([, f]) => f))
  const multiples = new Map()
  // Types whose factor is a multiple of f, computed once per distinct factor (harmonic total work).
  const multipleCount = f => {
    if (!multiples.has(f)) {
      let total = 0
      for (let m = f; m <= maxFactor; m += f) total += cnt.get(m) ?? 0
      multiples.set(f, total)
    }
    return multiples.get(f)
  }
  const B = BigInt(budget)
  const groups = types
    .map(([price, factor]) => ({ price: BigInt(price), count: BigInt(multipleCount(factor) - 1) }))
    .sort((a, b) => (a.price < b.price ? -1 : a.price > b.price ? 1 : 0))
  const w = groups[0].price
  let best = B / w
  let spent = 0n
  let count = 0n
  for (const g of groups) {
    const rest = B - spent
    if (rest < 0n) break
    const take = g.count < rest / g.price ? g.count : rest / g.price
    const none = 2n * count + rest / w
    const most = 2n * (count + take) + (rest - take * g.price) / w
    if (none > best) best = none
    if (most > best) best = most
    spent += g.count * g.price
    count += g.count
  }
  return Number(best)
}
