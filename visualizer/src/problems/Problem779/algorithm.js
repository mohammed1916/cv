export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj !== 'object' || !Number.isInteger(obj.n) || !Number.isInteger(obj.k)) throw new Error('Enter a JSON object like {"n":4,"k":5}.')
  const { n, k } = obj
  if (n < 1 || n > 30 || k < 1 || k > 2 ** (n - 1)) throw new Error('Need 1 <= n <= 30 and 1 <= k <= 2^(n-1).')
  return { n, k }
}
export function buildTrace({ n, k }) {
  // chain[d] is the position in row (n - d) of the symbol that determines the answer.
  const chain = []
  let cur = k
  for (let row = n; row >= 1; row--) { chain.push({ row, pos: cur }); cur = Math.ceil(cur / 2) }
  const values = new Array(chain.length).fill(null)
  const frames = [{ phase: 'start', pythonLine: 2, activeLine: 1, depth: 0, values: [...values], compare: null, why: `We walk up the rows and then back down, and repeat this until we reach row 1. The idea: each symbol is copied or flipped from its parent, so position ${k} in row ${n} needs only its ancestors. Row ${n} is built from row ${n - 1} by 0 -> 01 and 1 -> 10, so position ${k} is the ${k % 2 ? 'first' : 'second'} child of position ${Math.ceil(k / 2)} in the row above.`, message: `Row ${n} is built from row ${n - 1} by 0 -> 01 and 1 -> 10. Position ${k} is the ${k % 2 ? 'first' : 'second'} child of position ${Math.ceil(k / 2)} in the row above.` }]
  for (let d = 0; d < chain.length - 1; d++) {
    const { row, pos } = chain[d]
    frames.push({ phase: 'descend', pythonLine: 4, activeLine: 4, depth: d, values: [...values], compare: null, why: `Row ${row} position ${pos} is the child of row ${row - 1} position ${Math.ceil(pos / 2)}, so we need that parent's symbol before we can resolve this one. Going one row up.`, message: `Row ${row}, position ${pos} comes from row ${row - 1}, position ${Math.ceil(pos / 2)}. Recurse upward.` })
  }
  values[chain.length - 1] = 0
  frames.push({ phase: 'base', pythonLine: 3, activeLine: 3, depth: chain.length - 1, values: [...values], compare: null, why: 'The loop stops here because row 1 is reached. Row 1 is the single symbol "0", so there is nothing further up to ask and the upward walk ends with 0.', message: 'Row 1 is just "0", so the recursion bottoms out with 0.' })
  for (let d = chain.length - 2; d >= 0; d--) {
    const parent = values[d + 1]
    const odd = chain[d].pos % 2 === 1
    values[d] = odd ? parent : 1 - parent
    frames.push({ phase: 'resolve', pythonLine: (odd ? 6 : 7), activeLine: odd ? 5 : 6, depth: d, values: [...values],
      compare: { left: { label: 'Position mod 2', value: chain[d].pos % 2 }, right: { label: 'Odd test', value: 1 }, op: '=', verdict: odd ? 'Odd, so it copies its parent.' : 'Even, so it flips its parent.' },
      why: `Position ${chain[d].pos} in row ${chain[d].row} is ${odd ? 'odd, so it is the first child and copies its parent' : 'even, so it is the second child and flips its parent'} ${parent}. The result is ${values[d]}, and this symbol becomes the parent for the row below.`,
      message: `Position ${chain[d].pos} in row ${chain[d].row} is ${odd ? 'odd (first child): it copies' : 'even (second child): it flips'} its parent ${parent}, giving ${values[d]}.` })
  }
  const result = values[0]
  frames.push({ phase: 'done', pythonLine: (chain.length === 1 ? 3 : chain[0].pos % 2 === 1 ? 6 : 7), activeLine: chain.length === 1 ? 3 : chain[0].pos % 2 === 1 ? 5 : 6, depth: 0, values: [...values], compare: null, why: `The loop stops here because every ancestor has been resolved back to row ${n}. The ${k}-th symbol in row ${n} is therefore ${result}.`, message: `The ${k}-th symbol in row ${n} is ${result}.` })
  return { input: { n, k }, chain, result, frames }
}
export const code = `function kthGrammar(n, k) {
  // to find the k-th symbol in row n
  if (n === 1) return 0
  const parent = kthGrammar(n - 1, Math.floor((k + 1) / 2))
  if (k % 2 === 1) return parent
  return 1 - parent
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def kth_grammar(n, k):
    if n == 1:
        return 0
    parent = kth_grammar(n - 1, (k + 1) // 2)
    if k % 2 == 1:
        return parent
    return 1 - parent
`
