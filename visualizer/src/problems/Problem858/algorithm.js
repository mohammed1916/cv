export function parseInput(text) {
  const v = JSON.parse(text)
  if (!Array.isArray(v) || v.length !== 2 || v.some(x => !Number.isInteger(x))) throw new Error('Enter [p, q] as two integers.')
  const [p, q] = v
  if (p < 1 || p > 1000 || q < 1 || q > p) throw new Error('Need 1 <= q <= p <= 1000 (visualization cap).')
  return { p, q }
}

export function buildTrace({ p, q }) {
  const frames = []
  const f = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, a: null, b: null, g: null, m: null, n: null, ...extra })
  f('start', L('let a = p'), `Room side p = ${p}, laser hits the east wall at height q = ${q}. Unfold the room: the ray becomes a straight line that climbs q per room width.`, { pythonLine: 2, why: 'We do this step and repeat it, reducing the fraction, until the remainder is zero. The room side p and the climb q start as given; the laser has not moved yet.' })
  let a = p, b = q
  while (b) {
    f('gcd', L('set a and b'), `gcd step: (${a}, ${b}) -> (${b}, ${a % b}).`, { pythonLine: 4, a, b, why: `The Euclid step replaces (${a}, ${b}) with (${b}, ${a % b}). The loop repeats while the remainder b is not zero; here b is ${b}, so it repeats.`, compare: { left: { label: 'Remainder b', value: b }, right: { label: 'Stop value', value: 0 }, op: '>', verdict: 'Not zero, so the loop repeats.' } })
    ;[a, b] = [b, a % b]
  }
  const g = a
  const m = p / g, n = q / g
  f('reduce', L('let m = p divided by g'), `gcd = ${g}. The ray first hits a corner after m = p/g = ${m} room widths, by which time it has climbed n = q/g = ${n} room heights (m*q = n*p).`, { pythonLine: 6, g, m, n, why: `The loop stops here because the remainder reached zero, so the gcd is ${g}. Dividing p and q by it gives the smallest room widths m = ${m} and climbs n = ${n}; the parity of n and m decides the receptor.` })
  let result
  if (n % 2 === 0) {
    result = 0
    f('parity', L('if n is even'), `n = ${n} is even: an even number of heights means the corner is on the bottom edge, which is receptor 0.`, { pythonLine: 8, g, m, n, why: `The branch stops here: n = ${n} is even, so the corner is on the bottom edge. The check compares n mod 2 with 0, and they match.`, compare: { left: { label: 'n mod 2', value: n % 2 }, right: { label: 'Even check', value: 0 }, op: '=', verdict: 'Even, so the ray lands on receptor 0.' } })
  } else if (m % 2 === 1) {
    result = 1
    f('parity', L('if m is odd'), `n = ${n} is odd (top edge) and m = ${m} is odd (east wall): receptor 1.`, { pythonLine: 10, g, m, n, why: `n = ${n} is odd, so the corner is on the top edge. Now m = ${m} is checked: it is odd, so the corner is on the east wall, receptor 1.`, compare: { left: { label: 'm mod 2', value: m % 2 }, right: { label: 'Odd check', value: 1 }, op: '=', verdict: 'Odd, so the ray lands on receptor 1.' } })
  } else {
    result = 2
    f('parity', L('if m is odd'), `n = ${n} is odd (top edge) and m = ${m} is even (west wall): receptor 2.`, { pythonLine: 11, g, m, n, why: `n = ${n} is odd, so the corner is on the top edge. m = ${m} is even, so the corner is on the west wall, receptor 2. The loop stops here because the answer is known.`, compare: { left: { label: 'm mod 2', value: m % 2 }, right: { label: 'Odd check', value: 1 }, op: '≠', verdict: 'Even, so the ray lands on receptor 2.' } })
  }
  const doneLine = result === 0 ? L('if n is even') : result === 1 ? L('return receptor 1') : L('return receptor 2')
  f('done', doneLine, `The ray meets receptor ${result} first.`, { pythonLine: result === 0 ? 8 : (result === 1 ? 10 : 11), g, m, n, why: `The loop stops here because the parity check has decided the answer: the ray meets receptor ${result} first.` })
  return { input: { p, q }, result, frames }
}

export const code = `let a = p and b = q
while b is not 0 do
  set a and b to b and (a mod b)
let g be a, the greatest common divisor of p and q
let m = p divided by g and n = q divided by g
if n is even, the ray lands on the bottom edge: return receptor 0
if m is odd, the ray lands on the east wall: return receptor 1
return receptor 2`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def mirror_reflection(p, q):
    a, b = p, q
    while b:
        a, b = b, a % b
    g = a
    m, n = p // g, q // g
    if n % 2 == 0:
        return 0
    if m % 2 == 1:
        return 1
    return 2
`
