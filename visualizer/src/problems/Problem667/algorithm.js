export function parseInput(text) {
  const data = JSON.parse(text)
  const { n, k } = data ?? {}
  if (!Number.isInteger(n) || n < 1 || n > 10000) throw new Error('n must be an integer from 1 to 10,000.')
  if (!Number.isInteger(k) || k < 1 || k >= n) throw new Error('k must be an integer with 1 ≤ k < n.')
  return { n, k }
}

// Zig-zag from both ends: 1, k+1, 2, k, … uses differences k, k−1, …, 1, which gives exactly k distinct values.
export function buildTrace({ n, k }) {
  const out = []
  let lo = 1, hi = k + 1
  const frames = [{ phase: 'start', pythonLine: 2, perm: [], diffs: [], activeLine: L('const out = []'), why: `We need exactly ${k} distinct differences. Zig-zagging between the low end 1 and the high end ${k + 1} makes the differences k, k−1, … 1, one each. Nothing is placed yet.`, message: `Alternate between the low end and the high end of 1…${k + 1}.` }]
  let turnLow = true
  while (out.length < k + 1) {
    const fromLow = turnLow
    out.push(turnLow ? lo++ : hi--)
    turnLow = !turnLow
    frames.push({ phase: 'place', pythonLine: 5, perm: [...out], lo, hi, k, diffs: distinctDiffs(out), activeLine: L('out.push(turnLow ? lo++ : hi--)'),
      why: `The ${fromLow ? 'low' : 'high'} end gives ${out.at(-1)}. The pointers are now lo = ${lo} and hi = ${hi}, so the next value comes from the other end. ${out.length < k + 1 ? `The zig-zag needs ${k + 1} numbers and has ${out.length}, so it continues.` : ''}`,
      compare: { left: { label: 'Numbers placed', value: out.length }, right: { label: 'Needed', value: k + 1 }, op: out.length < k + 1 ? '<' : '>=', verdict: out.length < k + 1 ? 'Not enough yet, so keep zig-zagging.' : 'Enough placed.' },
      message: `Place ${out.at(-1)}.` })
  }
  frames.push({ phase: 'stop', pythonLine: 4, perm: [...out], lo, hi, k, diffs: distinctDiffs(out), activeLine: L('while (lo <= hi)'),
    why: `The loop stops here because ${out.length} numbers are placed, which is k + 1 = ${k + 1}. The zig-zag has used the differences ${k} down to 1, so the rest follows in order.`,
    compare: { left: { label: 'Numbers placed', value: out.length }, right: { label: 'Needed', value: k + 1 }, op: '>=', verdict: 'The zig-zag is complete, so the tail is appended in order.' },
    message: `The zig-zag has placed ${out.length} numbers. Stop and append the rest in order.` })
  for (let v = k + 2; v <= n; v++) {
    out.push(v)
    frames.push({ phase: 'tail', pythonLine: 11, perm: [...out], lo, hi, k, diffs: distinctDiffs(out), activeLine: L('for (let v = k + 2'),
      why: `${v} follows ${v - 1}, so their difference is 1. Difference 1 is already one of the ${k} values, so the count of distinct differences stays at ${k}.`,
      compare: { left: { label: 'Next value', value: v }, right: { label: 'Last value', value: n }, op: '<=', verdict: 'Still at most n, so it is appended.' },
      message: `Append ${v}: consecutive values give difference 1, already counted.` })
  }
  const result = out
  frames.push({ phase: 'done', pythonLine: 12, perm: [...result], diffs: distinctDiffs(result), result, activeLine: L('return out'),
    why: `Every value from 1 to ${n} is in the permutation once. Its distinct differences are ${distinctDiffs(result).join(', ')}, which is k = ${k}.`,
    message: `A permutation with ${distinctDiffs(result).length} distinct differences.` })
  return { input: { n, k }, result, frames }
}

function distinctDiffs(list) {
  return [...new Set(list.slice(1).map((v, i) => Math.abs(v - list[i])))].sort((a, b) => a - b)
}

export const code = `function constructArray(n, k) {
  const out = []
  let lo = 1
  let hi = k + 1
  let turnLow = true
  while (lo <= hi) {
    out.push(turnLow ? lo++ : hi--) // append lo if turn is low, otherwise append hi
    turnLow = !turnLow
  }
  for (let v = k + 2; v <= n; v++) out.push(v) // append k+2 through n in order
  return out
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def construct_array(n, k):
    out, lo, hi = [], 1, k + 1
    turn_low = True
    while lo <= hi:
        out.append(lo if turn_low else hi)
        if turn_low:
            lo += 1
        else:
            hi -= 1
        turn_low = not turn_low
    out += range(k + 2, n + 1)
    return out
`
