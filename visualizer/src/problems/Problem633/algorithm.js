export function parseInput(text) {
  const c = JSON.parse(text)
  if (!Number.isInteger(c) || c < 0 || c > 2147483647) throw new Error('Enter an integer c from 0 to 2,147,483,647.')
  return c
}

// Two pointers over the squares 0², 1², …, floor(√c)². The sum only grows when left moves right and
// only shrinks when right moves left, so the pointers can never skip a valid pair.
export function buildTrace(c) {
  const top = Math.floor(Math.sqrt(c))
  let left = 0
  let right = top
  const frames = [{ phase: 'start', why: 'We move the pointers toward each other and repeat until they cross. Left starts at 0 and right at the largest square not above c, so every candidate pair lies between them.', c, left, right, sum: null, result: null, activeLine: L('let left = 0'), pythonLine: P('left = 0'), message: `Put left on 0² and right on ${top}², the largest square not above ${c}.` }]
  let result = false
  while (left <= right) {
    const sum = left * left + right * right
    const hit = sum === c
    const verdict = hit ? 'Equal, so the pair is found.' : sum < c ? 'Too small, so left moves up.' : 'Too large, so right moves down.'
    frames.push({ phase: 'inspect', why: `The pair ${left}² and ${right}² adds to ${sum}. This is compared with the target ${c} to decide which pointer can move.`, compare: { left: { label: 'Sum of squares', value: sum }, right: { label: 'Target c', value: c }, op: hit ? '=' : sum < c ? '<' : '>', verdict }, c, left, right, sum, result: null, activeLine: L('const sum'), pythonLine: P('total = '), message: `${left}² + ${right}² = ${sum} compared with ${c}.` })
    if (hit) { result = true; break }
    if (sum < c) {
      left++
      frames.push({ phase: 'update', why: `The sum ${sum} is below ${c}, and only a larger left square can raise it, so left moves up to ${left}².`, c, left, right, sum, result: null, activeLine: L('left++'), pythonLine: P('left += 1'), message: `${sum} is below ${c}: move left up to ${left}², which increases the sum.` })
    } else {
      right--
      frames.push({ phase: 'update', why: `The sum ${sum} is above ${c}, and only a smaller right square can lower it, so right moves down to ${right}².`, c, left, right, sum, result: null, activeLine: L('right--'), pythonLine: P('right -= 1'), message: `${sum} is above ${c}: move right down to ${right}², which decreases the sum.` })
    }
  }
  frames.push({ phase: 'done', why: result ? `The loop stops here because the sum of ${left}² and ${right}² equals ${c}, so a valid pair has been found.` : `The loop stops here because left has passed right, so every pair of squares has been ruled out without a match.`, c, left, right, sum: null, result, activeLine: L(result ? 'return true' : 'return false'), pythonLine: P(result ? 'return True' : 'return False'), message: result ? `${c} = ${left}² + ${right}².` : `The pointers crossed without a match, so ${c} is not a sum of two squares.` })
  return { input: c, result, frames }
}

const SOURCE = `function judgeSquareSum(c) {
  let left = 0
  let right = Math.floor(Math.sqrt(c))
  while (left <= right) {
    const sum = left * left + right * right
    if (sum === c) return true
    if (sum < c) left++
    else right--
  }
  return false
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from math import isqrt

def judge_square_sum(c):
    left = 0
    right = isqrt(c)
    while left <= right:
        total = left * left + right * right
        if total == c:
            return True
        if total < c:
            left += 1
        else:
            right -= 1
    return False`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
