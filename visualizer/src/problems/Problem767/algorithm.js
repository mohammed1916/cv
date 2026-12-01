export function parseInput(text) {
  const s = JSON.parse(text)
  if (typeof s !== 'string' || s.length < 1 || s.length > 500 || !/^[a-z]+$/.test(s)) throw new Error('Enter a JSON string of 1-500 lowercase letters, e.g. "aab" (visualization cap: 500 characters).')
  return s
}
export function buildTrace(s) {
  const n = s.length
  const counts = new Map()
  for (const c of s) counts.set(c, (counts.get(c) || 0) + 1)
  const order = [...counts.entries()].sort((a, b) => b[1] - a[1])
  const frames = [{ phase: 'start', activeLine: L('const n = s.length'), pythonLine: 4, res: new Array(n).fill(''), i: -1, letter: '', counts: order,
    why: `We fill the result slots two apart, starting with the most frequent letter. The string has ${n} characters, so the result also has ${n}.`,
    message: `Reorganize "${s}" (length ${n}) so that no two adjacent characters are equal.` }]
  frames.push({ phase: 'count', activeLine: L('for (const c of s) count.set'), pythonLine: 5, res: new Array(n).fill(''), i: -1, letter: '', counts: order,
    why: 'Counting each letter tells us which one is most frequent, and that letter must be placed first.',
    message: `Count letters: ${order.map(([c, k]) => `${c}x${k}`).join(', ')}.` })
  const limit = Math.floor((n + 1) / 2)
  const mx = order[0][1]
  if (mx > limit) {
    frames.push({ phase: 'check', activeLine: L('if (order[0][1] >'), pythonLine: 7, res: new Array(n).fill(''), i: -1, letter: order[0][0], counts: order,
      why: `'${order[0][0]}' appears ${mx} times, but only ${limit} slots can hold it without touching. That is too many, so no arrangement exists and the check stops here.`,
      compare: { left: { label: `Copies of '${order[0][0]}'`, value: mx }, right: { label: 'Non-adjacent slots', value: limit }, op: '>', verdict: 'Too many copies: impossible.' },
      message: `'${order[0][0]}' appears ${mx} times but at most ${limit} slots can be pairwise non-adjacent in length ${n}. Impossible.` })
    frames.push({ phase: 'done', activeLine: L("return ''"), pythonLine: 8, res: new Array(n).fill(''), i: -1, letter: '', counts: order,
      why: 'The feasibility check failed, so the function returns early without filling any slot. The loop never starts.',
      message: 'Return the empty string.' })
    return { input: s, result: '', frames }
  }
  frames.push({ phase: 'check', activeLine: L('if (order[0][1] >'), pythonLine: 7, res: new Array(n).fill(''), i: -1, letter: order[0][0], counts: order,
    why: `'${order[0][0]}' needs ${mx} slots, and ${limit} non-adjacent slots exist. It fits, so we can continue to the placement loop.`,
    compare: { left: { label: `Copies of '${order[0][0]}'`, value: mx }, right: { label: 'Non-adjacent slots', value: limit }, op: '<=', verdict: 'It fits, so an arrangement exists.' },
    message: `Most frequent '${order[0][0]}' x${mx} fits within ${limit} non-adjacent slots, so a solution exists.` })
  const res = new Array(n).fill('')
  let i = 0
  for (const [c, k] of order) {
    for (let t = 0; t < k; t++) {
      res[i] = c
      frames.push({ phase: 'place', activeLine: L('res[i] = c'), pythonLine: 13, res: [...res], i, letter: c, counts: order,
        why: `Slot ${i} is the next free slot in the current pass. Writing '${c}' here means its next copy lands two slots later, so the copies never touch.`,
        message: `Place '${c}' at index ${i}. Then jump by 2 so copies of the same letter never touch.` })
      i += 2
      if (i >= n) {
        const wrapped = i
        i = 1
        frames.push({ phase: 'wrap', activeLine: L('if (i >= n) i = 1'), pythonLine: 16, res: [...res], i: -1, letter: c, counts: order,
          why: `The next slot ${wrapped} is past the end, so the even slots are full. The check ${wrapped} >= ${n} is true, and the loop wraps to index 1 to fill the odd slots.`,
          compare: { left: { label: 'Next slot', value: wrapped }, right: { label: 'Length n', value: n }, op: '>=', verdict: 'Past the end: wrap to index 1.' },
          message: `Index ${wrapped} is past the end, so wrap to the odd slots starting at 1.` })
      }
    }
  }
  const result = res.join('')
  frames.push({ phase: 'done', activeLine: L('return res.join'), pythonLine: 17, res: [...res], i: -1, letter: '', counts: order,
    why: 'Every letter has been placed, so the loop stops. The joined slots form a string with no two equal neighbours.',
    message: `Return "${result}".` })
  return { input: s, result, frames }
}
export const code = `function reorganizeString(s) {
  const n = s.length
  const count = new Map()
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1)
  const order = [...count.entries()].sort((a, b) => b[1] - a[1])
  if (order[0][1] > Math.floor((n + 1) / 2)) return ''
  const res = Array(n).fill('')
  let i = 0
  for (const [c, k] of order) {
    for (let t = 0; t < k; t++) {
      res[i] = c
      i += 2
      if (i >= n) i = 1
    }
  }
  return res.join('')
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import Counter

def reorganize_string(s):
    n = len(s)
    cnt = Counter(s)
    order = cnt.most_common()
    if order[0][1] > (n + 1) // 2:
        return ""
    res = [''] * n
    i = 0
    for c, k in order:
        for _ in range(k):
            res[i] = c
            i += 2
            if i >= n:
                i = 1
    return ''.join(res)`
