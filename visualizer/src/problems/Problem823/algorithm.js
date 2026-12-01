export function parseInput(text) {
  const data = JSON.parse(text)
  const arr = data?.arr
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 200 || arr.some(v => !Number.isInteger(v) || v < 2 || v > 1000000000)) throw new Error('arr must be 1–200 integers from 2 to 1,000,000,000.')
  if (new Set(arr).size !== arr.length) throw new Error('Values in arr are distinct.')
  return { arr }
}

const MOD = 1000000007n
const JS_LINES = [
  'function numFactoredBinaryTrees(arr) {',
  '  const sorted = [...arr].sort((a, b) => a - b) // a factor is always smaller than its product',
  '  const count = new Map() // count.get(x) = trees whose root is x',
  '  for (const x of sorted) {',
  '    let total = 1n // a leaf alone',
  '    for (const a of sorted) {',
  '      if (a >= x) break',
  '      if (x % a === 0 && count.has(x / a)) total += count.get(a) * count.get(x / a) // a is the left child, x / a the right',
  '    }',
  '    count.set(x, total % MOD)',
  '  }',
  '  let answer = 0n',
  '  for (const v of count.values()) answer = (answer + v) % MOD',
  '  return Number(answer) // return the total over all roots',
  '}',
]
const PY_LINES = [
  'def num_factored_binary_trees(arr):',
  '    MOD = 10**9 + 7',
  '    arr = sorted(arr)',
  '    count = {}',
  '    for x in arr:',
  '        total = 1',
  '        for a in arr:',
  '            if a >= x:',
  '                break',
  '            if x % a == 0 and x // a in count:',
  '                total += count[a] * count[x // a]',
  '        count[x] = total % MOD',
  '    return sum(count.values()) % MOD',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// Each root x has 1 leaf-only tree plus, for every factor a with x / a also present, count(a) * count(x / a) trees.
export function buildTrace({ arr }) {
  const sorted = [...arr].sort((a, b) => a - b)
  const count = new Map()
  const rows = []
  const frames = [{ phase: 'start', x: null, pairs: [], rows: [], activeLine: L('const sorted'), pythonLine: P('arr = sorted'),
    why: `We take each value as a root in increasing order and repeat until every root is counted. Smaller values are finished first, so their counts are ready when a larger root needs them.`,
    message: 'Sorted values: each root is built from smaller factors.' }]
  for (const x of sorted) {
    let total = 1n
    const pairs = []
    for (const a of sorted) {
      if (a >= x) break
      if (x % a === 0 && count.has(x / a)) {
        const add = count.get(a) * count.get(x / a)
        total += add
        pairs.push([a, x / a])
      }
    }
    // The inner loop breaks at x itself: a root's left child must be strictly smaller than the root.
    frames.push({ phase: 'stop', x, pairs: pairs.slice(), rows: rows.map(r => ({ ...r })), activeLine: L('if (a >= x) break'), pythonLine: P('if a >= x'),
      why: `The inner loop stops here because it reached ${x} itself. A left child must be strictly smaller than the root, so nothing at or above ${x} is tried as a factor.`,
      compare: { left: { label: 'Candidate factor a', value: x }, right: { label: 'Root x', value: x }, op: '>=', verdict: 'The loop breaks: a factor must be smaller than the root.' },
      message: `The factor search for ${x} stops at ${x}.` })
    count.set(x, total % MOD)
    rows.push({ value: x, pairs: pairs.map(([l, r]) => `${l}·${r}`).join(' ') || '–', trees: Number(total % MOD) })
    frames.push({ phase: pairs.length ? 'pairs' : 'leaf', x, pairs, rows: rows.map(r => ({ ...r })), activeLine: L('total += count.get(a)'), pythonLine: P('total += count[a]'),
      why: pairs.length
        ? `For root ${x}, the factors that divide it and whose partner ${x} / a is in the list give ${pairs.length} pair${pairs.length === 1 ? '' : 's'}: ${pairs.map(([l, r]) => `${l} and ${r}`).join('; ')}. Each pair adds the product of its two counts to the single leaf.`
        : `No smaller factor of ${x} has its partner in the list, so ${x} can only be a single-node tree, and its count is 1.`,
      message: pairs.length ? `${x}: factor pairs ${pairs.map(([l, r]) => `${l}×${r}`).join(', ')} add ${total - 1n} trees on top of the single leaf.` : `${x} has no factor pair in the list, so it is a single leaf.` })
  }
  const result = Number([...count.values()].reduce((s, v) => (s + v) % MOD, 0n))
  frames.push({ phase: 'done', x: null, pairs: [], rows: rows.map(r => ({ ...r })), result, activeLine: L('return Number(answer)'), pythonLine: P('return sum'),
    why: `The outer loop stops here because every value has been used as a root. The answer is the sum of all root counts, taken modulo 1000000007.`,
    message: `${result} trees in total.` })
  return { input: { arr }, result, frames }
}
