export function parseInput(text) {
  const s = JSON.parse(text)
  if (typeof s !== 'string' || s.length < 1 || s.length > 60 || !/^[LR.]+$/.test(s)) throw new Error('Enter a JSON string of 1-60 characters using only L, R and . (visualization cap: 60).')
  return s
}
export function buildTrace(s) {
  const n = s.length
  const force = new Array(n).fill(0)
  const frames = [{ phase: 'start', pythonLine: 4, activeLine: 3, index: -1, f: 0, force: [...force],
    why: 'We do this step and repeat it for every domino: one sweep left to right, then one sweep right to left. Each domino ends with a net force, and its sign gives the final fall. Nothing has been pushed yet, so every force is 0.',
    message: `Each domino gets a signed force: positive means falling right, negative means falling left. Strength n = ${n} at an initial push, decaying by 1 per cell.` }]
  let f = 0
  for (let i = 0; i < n; i++) {
    const before = f
    let why, compare = null
    if (s[i] === 'R') { f = n; why = `'R' at ${i} pushes right with the maximum force ${n}. That force will weaken by 1 for each cell it travels.` }
    else if (s[i] === 'L') { f = 0; why = `'L' at ${i} pushes left, so it blocks any rightward force from the left. The rightward force resets to 0.` }
    else {
      f = Math.max(f - 1, 0)
      why = `The standing domino at ${i} gets the rightward force from its left neighbour, one cell weaker. It is now ${f}.`
      compare = { left: { label: 'Force after one cell', value: before - 1 }, right: { label: 'Zero floor', value: 0 }, op: before - 1 > 0 ? '>' : '<=', verdict: before - 1 > 0 ? 'Still positive, so the push carries on.' : 'Would drop to zero or below, so it stops at 0.' }
    }
    force[i] += f
    frames.push({ phase: 'right', pythonLine: s[i] === 'R' ? 7 : s[i] === 'L' ? 9 : 11, activeLine: 9, index: i, f, force: [...force], why, compare, message: `Left-to-right at ${i}: ${why} Force[${i}] = ${force[i]}.` })
  }
  frames.push({ phase: 'right', pythonLine: 5, activeLine: 5, index: n - 1, f, force: [...force],
    why: `The rightward sweep stops here because every domino from 0 to ${n - 1} has been visited. Each value in force now holds only the rightward part.`,
    compare: null, message: `The left-to-right sweep ends after index ${n - 1}.` })
  f = 0
  for (let i = n - 1; i >= 0; i--) {
    const before = f
    let why, compare = null
    if (s[i] === 'L') { f = n; why = `'L' at ${i} pushes left with the maximum force ${n}. That force will weaken by 1 for each cell it travels.` }
    else if (s[i] === 'R') { f = 0; why = `'R' at ${i} pushes right, so it blocks any leftward force from the right. The leftward force resets to 0.` }
    else {
      f = Math.max(f - 1, 0)
      why = `The standing domino at ${i} gets the leftward force from its right neighbour, one cell weaker. It is now ${f}.`
      compare = { left: { label: 'Force after one cell', value: before - 1 }, right: { label: 'Zero floor', value: 0 }, op: before - 1 > 0 ? '>' : '<=', verdict: before - 1 > 0 ? 'Still positive, so the push carries on.' : 'Would drop to zero or below, so it stops at 0.' }
    }
    force[i] -= f
    frames.push({ phase: 'left', pythonLine: s[i] === 'L' ? 16 : s[i] === 'R' ? 18 : 20, activeLine: 15, index: i, f, force: [...force], why, compare, message: `Right-to-left at ${i}: ${why} Net force[${i}] = ${force[i]}.` })
  }
  frames.push({ phase: 'left', pythonLine: 14, activeLine: 11, index: 0, f, force: [...force],
    why: 'The leftward sweep stops here because index 0 is the last domino. Every net force is now final.',
    compare: null, message: 'The right-to-left sweep ends at index 0.' })
  const out = force.map(x => (x > 0 ? 'R' : x < 0 ? 'L' : '.')).join('')
  frames.push({ phase: 'done', pythonLine: 22, activeLine: 16, index: -1, f: 0, force: [...force],
    why: `The loop stops here because both sweeps are finished. A positive net force gives R, a negative one gives L, and zero stays upright, so the final state is "${out}".`,
    compare: null,
    message: `Positive force falls R, negative falls L, zero stays upright (balanced or never touched): "${out}".` })
  return { input: s, result: out, frames }
}
export const code = `function pushDominoes(dominoes)
  set n to the number of dominoes
  create force[i] = 0 for every domino i
  set f to 0
  for i from 0 up to n - 1, scanning left to right
    if dominoes[i] is R then set f to n
    else if dominoes[i] is L then set f to 0
    otherwise set f to max(f - 1, 0)
    add f to force[i]
  set f to 0
  for i from n - 1 down to 0, scanning right to left
    if dominoes[i] is L then set f to n
    else if dominoes[i] is R then set f to 0
    otherwise set f to max(f - 1, 0)
    subtract f from force[i]
  return "R" where force > 0, "L" where force < 0, "." elsewhere`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def push_dominoes(dominoes):
    n = len(dominoes)
    force = [0] * n
    f = 0
    for i in range(n):
        if dominoes[i] == 'R':
            f = n
        elif dominoes[i] == 'L':
            f = 0
        else:
            f = max(f - 1, 0)
        force[i] += f
    f = 0
    for i in range(n - 1, -1, -1):
        if dominoes[i] == 'L':
            f = n
        elif dominoes[i] == 'R':
            f = 0
        else:
            f = max(f - 1, 0)
        force[i] -= f
    return ''.join('R' if x > 0 else 'L' if x < 0 else '.' for x in force)
`
