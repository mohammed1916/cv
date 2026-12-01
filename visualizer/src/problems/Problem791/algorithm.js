export function parseInput(text) {
  const v = JSON.parse(text)
  const err = 'Enter {"order":"cba","s":"abcd"}: lowercase letters only, order has 1-26 distinct letters, s has 1-40 letters.'
  if (!v || typeof v.order !== 'string' || typeof v.s !== 'string') throw new Error(err)
  const { order, s } = v
  if (!/^[a-z]{1,26}$/.test(order) || new Set(order).size !== order.length || !/^[a-z]{1,40}$/.test(s)) throw new Error(err)
  return { order, s }
}
export function buildTrace({ order, s }) {
  const count = new Map()
  const entries = () => [...count.entries()].map(([ch, c]) => `${ch}:${c}`)
  const frames = [{ phase: 'start', activeLine: 1, pythonLine: 2, counts: [], out: '', current: '', compare: null,
    why: 'We count the letters of s first, then walk the custom order and repeat one step per order letter until every order letter is visited. Letters not in the order are appended at the end. Nothing is placed yet, so the output is empty.',
    message: 'Plan: count how often each character occurs in s, then rebuild the string following the custom order.' }]
  for (const ch of s) {
    count.set(ch, (count.get(ch) || 0) + 1)
    frames.push({ phase: 'count', activeLine: 2, pythonLine: 4, counts: entries(), out: '', current: ch, compare: null,
      why: `Reading "${ch}" from s adds one to its tally, so it now has ${count.get(ch)} occurrence(s) counted.`,
      message: `Read "${ch}" from s: its count becomes ${count.get(ch)}.` })
  }
  let out = ''
  for (const ch of order) {
    if (count.has(ch)) {
      const c = count.get(ch)
      count.delete(ch)
      out += ch.repeat(c)
      frames.push({ phase: 'emit', activeLine: 6, pythonLine: 8, counts: entries(), out, current: ch, compare: null,
        why: `"${ch}" is the next letter in the custom order and s holds ${c} copies. All ${c} go out together, then the letter leaves the counts so it is not emitted twice.`,
        message: `"${ch}" is next in the custom order and occurs ${c} time(s) in s: append "${ch.repeat(c)}" and remove it from the counts.` })
    } else {
      frames.push({ phase: 'miss', activeLine: 7, pythonLine: 7, counts: entries(), out, current: ch, compare: null,
        why: `"${ch}" appears in the order but has no remaining count in s, so the loop moves on to the next order letter without appending anything.`,
        message: `"${ch}" is in the order but not in s: nothing to append.` })
    }
  }
  for (const [ch, c] of [...count.entries()]) {
    out += ch.repeat(c)
    frames.push({ phase: 'rest', activeLine: 9, pythonLine: 10, counts: entries(), out, current: ch, compare: null,
      why: `"${ch}" was never in the order, so the order loop left it behind. It is appended now, with all ${c} copies, after the ordered letters.`,
      message: `"${ch}" is not in the order, so its position is free: append "${ch.repeat(c)}" at the end.` })
  }
  frames.push({ phase: 'done', activeLine: 10, pythonLine: 11, counts: [], out, current: '', compare: null,
    why: 'Every order letter has been visited and every leftover letter appended. The loops stop here and the built string is returned.',
    message: `Result: "${out}".` })
  return { input: { order, s }, result: out, frames }
}
export const code = `function customSortString(order, s) {
  const count = new Map()
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1)
  let out = ''
  for (const ch of order) {
    if (count.has(ch)) {
      const c = count.get(ch)
      count.delete(ch)
      out += ch.repeat(c)
    }
  }
  for (const [ch, c] of count) out += ch.repeat(c)
  return out
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def custom_sort_string(order, s):
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    out = []
    for ch in order:
        if ch in count:
            out.append(ch * count.pop(ch))
    for ch, c in count.items():
        out.append(ch * c)
    return "".join(out)
`
