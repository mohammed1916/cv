export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj !== 'object' || typeof obj.start !== 'string' || typeof obj.end !== 'string') throw new Error('Enter a JSON object like {"start":"RXXLRXRXL","end":"XRLXXRRLX"}.')
  const { start, end } = obj
  if (start.length < 1 || start.length > 60 || end.length !== start.length || !/^[LRX]+$/.test(start) || !/^[LRX]+$/.test(end)) throw new Error('start and end must be equal-length strings of 1-60 characters using only L, R and X (visualization cap: 60).')
  return { start, end }
}
export function buildTrace({ start, end }) {
  const n = start.length
  const frames = [{ phase: 'start', pythonLine: 3, activeLine: 1, i: 0, j: 0,
    why: 'We do this step and repeat it, moving two pointers along the strings, until one string runs out of L or R letters. Each pointer skips X and then the letters must match in order. The loop stops at the first mismatch or at the end.',
    message: 'An R can only move right and an L only left, and they never cross. So the non-X letters must match in order, with each R no further right in start than in end, and each L no further left.' }]
  let i = 0, j = 0
  const done = (result, message, line, py) => { frames.push({ phase: 'done', pythonLine: py, activeLine: line, i, j, message }); return { input: { start, end }, result, frames } }
  for (;;) {
    while (i < n && start[i] === 'X') i++
    while (j < n && end[j] === 'X') j++
    frames.push({ phase: 'skip', pythonLine: 5, activeLine: 5, i, j,
      why: `We skip the X characters so each pointer sits on a meaningful letter. Pointer i stops at ${i}${i < n ? ` ('${start[i]}')` : ' (the end)'} in start, and pointer j stops at ${j}${j < n ? ` ('${end[j]}')` : ' (the end)'} in end.`,
      message: `Skip X on both strings: pointer i = ${i}${i < n ? ` ('${start[i]}')` : ' (end)'}, j = ${j}${j < n ? ` ('${end[j]}')` : ' (end)'}.` })
    if (i === n || j === n) {
      const ok = i === n && j === n
      frames.push({ phase: 'compare', pythonLine: 9, activeLine: 7, i, j,
        why: ok
          ? 'Both pointers reached the end together, so both strings have the same L and R letters in the same order. The loop stops here and the answer is True.'
          : 'One pointer reached the end before the other. The strings have different numbers of L and R letters, so the loop stops here and the answer is False.',
        compare: { left: { label: 'i reached end', value: i === n ? 'yes' : 'no' }, right: { label: 'j reached end', value: j === n ? 'yes' : 'no' }, op: '=', verdict: ok ? 'Both finished together.' : 'Only one finished: return False.' },
        message: ok ? 'Both strings ran out of L/R letters together.' : 'One string has an extra L or R that the other lacks.' })
      return done(ok, ok ? 'Return True.' : 'Return False: letter counts differ.', 7, 10)
    }
    if (start[i] !== end[j]) {
      frames.push({ phase: 'compare', pythonLine: 11, activeLine: 8, i, j,
        why: `The letters at the pointers are '${start[i]}' and '${end[j]}', and they differ. Letters can never pass each other, so the order is broken. The loop stops here and returns False.`,
        compare: { left: { label: 'start letter', value: start[i] }, right: { label: 'end letter', value: end[j] }, op: '≠', verdict: 'Different letters: break out and return False.' },
        message: `start[${i}] = '${start[i]}' but end[${j}] = '${end[j]}': the letter order differs, and L and R can never pass each other.` })
      return done(false, 'Return False.', 8, 12)
    }
    if (start[i] === 'L' && i < j) {
      frames.push({ phase: 'compare', pythonLine: 13, activeLine: 9, i, j,
        why: `This L is at ${i} in start but must reach ${j} in end, which is further right. An L can only move left, so this is impossible. The loop stops here and returns False.`,
        compare: { left: { label: 'i (start)', value: i }, right: { label: 'j (end)', value: j }, op: '<', verdict: 'An L cannot move right: break out and return False.' },
        message: `This L must go from ${i} to ${j}, which is to the right. L only moves left, so this is impossible.` })
      return done(false, 'Return False.', 9, 14)
    }
    if (start[i] === 'R' && i > j) {
      frames.push({ phase: 'compare', pythonLine: 15, activeLine: 10, i, j,
        why: `This R is at ${i} in start but must reach ${j} in end, which is further left. An R can only move right, so this is impossible. The loop stops here and returns False.`,
        compare: { left: { label: 'i (start)', value: i }, right: { label: 'j (end)', value: j }, op: '>', verdict: 'An R cannot move left: break out and return False.' },
        message: `This R must go from ${i} to ${j}, which is to the left. R only moves right, so this is impossible.` })
      return done(false, 'Return False.', 10, 16)
    }
    frames.push({ phase: 'match', pythonLine: 17, activeLine: 11, i, j,
      why: `The letters match and the move is allowed: a '${start[i]}' at ${i} can reach ${j} by moving in its own direction or staying. So both pointers advance and the loop continues.`,
      message: `'${start[i]}' at ${i} can reach ${j} (${start[i] === 'L' ? 'moving left or staying' : 'moving right or staying'}). Advance both pointers.` })
    i++
    j++
  }
}
export const code = `function canTransform(start, end) {
  const n = start.length
  let i = 0, j = 0
  for (;;) {
    while (i < n && start[i] === 'X') i++
    while (j < n && end[j] === 'X') j++
    if (i === n || j === n) return i === n && j === n
    if (start[i] !== end[j]) return false
    if (start[i] === 'L' && i < j) return false
    if (start[i] === 'R' && i > j) return false
    i++
    j++
  }
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def can_transform(start, end):
    n = len(start)
    i = j = 0
    while True:
        while i < n and start[i] == 'X':
            i += 1
        while j < n and end[j] == 'X':
            j += 1
        if i == n or j == n:
            return i == n and j == n
        if start[i] != end[j]:
            return False
        if start[i] == 'L' and i < j:
            return False
        if start[i] == 'R' and i > j:
            return False
        i += 1
        j += 1
`
