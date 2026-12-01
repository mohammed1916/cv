export function parseInput(text) {
  const n = JSON.parse(text)
  if (!Number.isInteger(n) || n < 1 || n > 1000) throw new Error('Enter a JSON integer n with 1 <= n <= 1000 (visualization cap; LeetCode allows 10000).')
  return n
}
export function buildTrace(n) {
  const status = [] // 'good' | 'same' | 'invalid'
  const frames = [{ phase: 'start', activeLine: 1, pythonLine: 2, x: 0, count: 0, digits: '', why: 'We do this step and repeat it for each number from 1 to n, until every number has been checked. A number is good when every digit rotates and at least one digit changes.', compare: null, message: 'Examine 1..n. A number is good if every digit rotates to a digit and at least one digit changes.' }]
  let count = 0
  for (let x = 1; x <= n; x++) {
    let valid = true, changed = false
    const digits = String(x)
    for (const d of digits) {
      if ('347'.includes(d)) { valid = false; break }
      if ('2569'.includes(d)) changed = true
    }
    const kind = !valid ? 'invalid' : changed ? 'good' : 'same'
    status.push(kind)
    if (kind === 'good') count++
    const why = kind === 'invalid' ? `it has a digit from 3, 4, 7, which becomes invalid when rotated`
      : kind === 'good' ? `all digits rotate and at least one of 2, 5, 6, 9 changes it`
      : `every digit is 0, 1, or 8, so it rotates to itself`
    frames.push({ phase: kind, activeLine: kind === 'good' ? 8 : kind === 'invalid' ? 5 : 7, pythonLine: kind === 'good' ? 13 : kind === 'invalid' ? 8 : 12, x, count, digits, why: `We do this step for ${x} and repeat it for each number up to ${n}. Here ${why}, so ${kind === 'good' ? 'it is counted' : 'it is skipped'}.`, compare: null, message: `${x}: ${why}${kind === 'good' ? ' (counted).' : ' (not counted).'}` })
  }
  frames.push({ phase: 'done', activeLine: 10, pythonLine: 14, x: n, count, digits: '', why: `The loop stops here because every number from 1 to ${n} has been checked. The ${count} counted numbers are the answer.`, compare: null, message: `${count} good numbers in 1..${n}.` })
  return { input: n, result: count, status, frames }
}
export const code = `function rotatedDigits(n) {
  let count = 0
  for (let x = 1; x <= n; x++) {
    const digits = String(x)
    if (/[347]/.test(digits)) continue
    const changed = /[2569]/.test(digits)
    if (!changed) continue
    count++
  }
  return count
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def rotated_digits(n):
    count = 0
    for x in range(1, n + 1):
        valid = True
        changed = False
        for d in str(x):
            if d in "347":
                valid = False
                break
            if d in "2569":
                changed = True
        if valid and changed:
            count += 1
    return count
`
