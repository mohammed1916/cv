const isPal = x => { const s = String(x); return s === [...s].reverse().join('') }
export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v !== 'object' || typeof v.left !== 'string' || typeof v.right !== 'string' || !/^[1-9]\d{0,12}$/.test(v.left) || !/^[1-9]\d{0,12}$/.test(v.right)) throw new Error('Enter {"left": "4", "right": "1000"} with positive integer strings of up to 1,000,000,000,000 (capped for visualization).')
  if (Number(v.right) > 1e12) throw new Error('right must be at most 1,000,000,000,000 (capped for visualization).')
  if (Number(v.left) > Number(v.right)) throw new Error('left must not exceed right.')
  return { left: v.left, right: v.right }
}
export function buildTrace({ left, right }) {
  const lo = Number(left), hi = Number(right)
  const frames = [{ phase: 'start', pythonLine: 2, activeLine: L('Let L and R'), count: 0, candidates: [], why: 'We do this step and repeat it for each half from 1 to 999 until every palindromic root has been tried. A palindrome is fixed by its first half, so each root is built from a half and then squared and tested.', message: `Count x in [${lo}, ${hi}] with x and sqrt(x) both palindromes. Every palindromic root is built from a half, so only those roots are tried.` }]
  const candidates = []
  let count = 0
  for (let half = 1; half < 1000; half++) {
    const s = String(half)
    const roots = [Number(s + [...s].reverse().join('')), Number(s + [...s].reverse().slice(1).join(''))]
    for (const root of roots) {
      const sq = root * root
      if (sq > hi) continue
      if (sq < lo) { continue }
      const ok = isPal(sq)
      if (ok) count++
      candidates.push({ root, sq, ok })
      frames.push({ phase: ok ? 'accept' : 'reject', pythonLine: ok ? 11 : 10, activeLine: ok ? L('increase count by 1') : L('if L <= sq <= R'), count, candidates: candidates.map(c => ({ ...c })).slice(-60), index: candidates.length - 1, half,
        why: ok
          ? `Root ${root} is a palindrome built from half ${half}, and its square ${sq} lies in [${lo}, ${hi}] and reads the same both ways, so it counts.`
          : `Root ${root} is a palindrome built from half ${half}. Its square ${sq} lies in the range, but it is not a palindrome, so it does not count.`,
        compare: { left: { label: 'Square', value: sq }, right: { label: 'Upper bound R', value: hi }, op: '<=', verdict: ok ? 'In range and a palindrome, so count it.' : 'In range, but not a palindrome, so skip it.' },
        message: ok ? `Root ${root} (from half ${half}): ${root}^2 = ${sq} is a palindrome, so it counts. Total ${count}.` : `Root ${root} (from half ${half}): ${root}^2 = ${sq} is not a palindrome.` })
    }
  }
  frames.push({ phase: 'done', pythonLine: 7, activeLine: L('for each half'), count, candidates: candidates.slice(-60).map(c => ({ ...c })), index: -1, why: `The loop stops here because every half from 1 to 999 has been used, so every palindromic root up to the bound has been generated and tested. Nothing more can be added.`, message: `All halves are tried. Count so far ${count}.` })
  frames.push({ phase: 'done', pythonLine: 12, activeLine: L('return count'), count, candidates: candidates.slice(-60).map(c => ({ ...c })), index: -1, why: `The answer is ${count}: that many roots from the generated list have squares in [${lo}, ${hi}] that are palindromes.`, message: `${count} super-palindromes in [${lo}, ${hi}].` })
  return { input: { left, right }, result: count, frames }
}
export const code = `Let L and R be the bounds as integers, and set count to 0
for each half from 1 to 999
  let s be the digits of half
  for each root in [s followed by its reverse, s followed by its reverse with its first digit dropped]
    let sq be root squared
    if L <= sq <= R and sq is a palindrome
      increase count by 1
return count`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def superpalindromes_in_range(left, right):
    L, R = int(left), int(right)
    def is_pal(x):
        s = str(x)
        return s == s[::-1]
    count = 0
    for half in range(1, 1000):
        s = str(half)
        for root in (int(s + s[::-1]), int(s + s[-2::-1])):
            if L <= root * root <= R and is_pal(root * root):
                count += 1
    return count`
