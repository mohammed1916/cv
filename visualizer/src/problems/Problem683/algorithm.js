export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.bulbs) || spec.bulbs.length < 1 || spec.bulbs.length > 30) throw new Error('Use 1 to 30 bulbs.')
  const n = spec.bulbs.length
  if (new Set(spec.bulbs).size !== n || spec.bulbs.some(v => !Number.isInteger(v) || v < 1 || v > n)) throw new Error(`bulbs must list each position from 1 to ${n} exactly once.`)
  if (!Number.isInteger(spec.k) || spec.k < 0 || spec.k > n) throw new Error(`k must be from 0 to ${n}.`)
  return spec
}

export function buildTrace(spec) {
  const { bulbs, k } = spec
  const n = bulbs.length
  // on[p] for positions 1..n; the padding at 0 and n + 1 is always dark.
  const on = Array(n + 2).fill(false)
  const lit = () => on.slice(1, n + 1)
  const frames = [{ phase: 'start', pythonLine: 3, activeLine: L('const on = Array(n + 2)'), day: 0, position: null, left: null, right: null, lit: lit(), hit: null, result: null, why: `We do this step and repeat it until two lit bulbs have exactly ${k} dark bulbs between them, or the days run out. Bulbs light one per day, so no pattern exists before day 1.`, message: `Bulbs come on one per day. Look for two lit bulbs with exactly ${k} dark bulbs between them.` }]
  let answer = -1
  for (let day = 1; day <= n; day++) {
    const position = bulbs[day - 1]
    on[position] = true
    // A bulb `k + 1` steps away with only dark bulbs in between completes the pattern.
    const between = (from, to) => { for (let p = from + 1; p < to; p++) if (on[p]) return false; return true }
    const left = position - k - 1, right = position + k + 1
    const leftHit = left >= 1 && on[left] && between(left, position)
    const rightHit = right <= n && on[right] && between(position, right)
    const hit = leftHit || rightHit
    frames.push({ phase: 'light', pythonLine: 5, activeLine: L('on[pos] = true'), day, position, left, right, lit: lit(), hit: hit ? (leftHit ? left : right) : null, result: null, why: `Day ${day} lights bulb ${position}. Its candidate partners are ${left} and ${right}, each ${k + 1} steps away. ${hit ? 'The gap between one of them and this bulb is all dark, so the pattern holds.' : 'Neither partner is lit with an all-dark gap, so no pattern yet.'}`,
      compare: { left: { label: 'Left partner', value: left }, right: { label: 'First position', value: 1 }, op: left >= 1 ? '>=' : '<', verdict: left >= 1 ? 'Inside the row, so the left partner is checked.' : 'Off the left edge, so the left partner is skipped.' },
      message: hit ? `Day ${day}: bulb ${position} lights, and bulb ${leftHit ? left : right} has exactly ${k} dark bulbs between them.` : `Day ${day}: bulb ${position} lights. No lit pair fits the gap yet.` })
    if (hit) {
      answer = day
      frames.push({ phase: 'match', pythonLine: leftHit ? 8 : 10, activeLine: leftHit ? L('if (left >= 1') : L('if (right <= n'), day, position, left, right, lit: lit(), hit: leftHit ? left : right, result: day, why: `The loop breaks here because day ${day} completes the pattern: bulb ${leftHit ? left : right} and bulb ${position} have exactly ${k} dark bulbs between them. Later days cannot give an earlier answer.`, message: `The first day with the pattern is day ${day}.` })
      break
    }
  }
  if (answer === -1) frames.push({ phase: 'done', pythonLine: 11, activeLine: L('return -1'), day: n, position: null, left: null, right: null, lit: lit(), hit: null, result: -1, why: `The loop stops here because all ${n} days have been checked without a pair of lit bulbs with exactly ${k} dark bulbs between them. The answer is -1.`, message: 'No day produces the pattern.' })
  return { input: spec, result: answer, frames }
}

export const code = `function kEmptySlots(bulbs, k) {
  const n = bulbs.length
  const on = Array(n + 2).fill(false)
  const onlyDarkBetween = (a, b) => {
    for (let p = a + 1; p < b; p++) if (on[p]) return false
    return true
  }
  for (let day = 1; day <= n; day++) {
    const pos = bulbs[day - 1]
    on[pos] = true
    const left = pos - k - 1
    const right = pos + k + 1
    if (left >= 1 && on[left] && onlyDarkBetween(left, pos)) return day
    if (right <= n && on[right] && onlyDarkBetween(pos, right)) return day
  }
  return -1
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def k_empty_slots(bulbs, k):
    n = len(bulbs)
    on = [False] * (n + 2)
    for day, pos in enumerate(bulbs, 1):
        on[pos] = True
        left, right = pos - k - 1, pos + k + 1
        if left >= 1 and on[left] and not any(on[left + 1:pos]):
            return day
        if right <= n and on[right] and not any(on[pos + 1:right]):
            return day
    return -1
`
