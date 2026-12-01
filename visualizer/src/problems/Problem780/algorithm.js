export function parseInput(text) {
  const obj = JSON.parse(text)
  const keys = ['sx', 'sy', 'tx', 'ty']
  if (!obj || typeof obj !== 'object' || keys.some(key => !Number.isInteger(obj[key]) || obj[key] < 1 || obj[key] > 1000000000)) throw new Error('Enter a JSON object {"sx":..,"sy":..,"tx":..,"ty":..} with integers from 1 to 1,000,000,000.')
  return { sx: obj.sx, sy: obj.sy, tx: obj.tx, ty: obj.ty }
}
export function buildTrace({ sx, sy, tx: tx0, ty: ty0 }) {
  let tx = tx0, ty = ty0
  const frames = [{ phase: 'start', pythonLine: 2, activeLine: 2, tx, ty, compare: null, why: `We step backwards from the target and repeat until the pair matches the start or can no longer shrink. The idea: a point (x, y) can only come from (x - y, y) or (x, y - x), so the larger coordinate's parent is unique. Working back from (${tx}, ${ty}), the larger coordinate must have come from subtracting the smaller one.`, message: `From (x, y) you may go to (x+y, y) or (x, x+y). Work backwards from (${tx}, ${ty}): the larger coordinate must have come from subtracting the smaller one, so the parent is unique.` }]
  while (tx > sx && ty > sy && tx !== ty) {
    if (tx > ty) {
      const old = tx
      tx %= ty
      frames.push({ phase: 'reverse', pythonLine: 4, activeLine: 4, tx, ty, compare: { left: { label: 'tx', value: old }, right: { label: 'ty', value: ty }, op: '>', verdict: 'tx is larger, so undo the (x+y, y) steps by taking the remainder.' },
        why: `tx = ${old} is larger than ty = ${ty}, so the previous point was (${old - ty}, ${ty}) or further back. Taking ${old} mod ${ty} undoes all of those subtractions at once, leaving tx = ${tx}.`,
        message: `tx = ${old} is larger than ty = ${ty}: undo many (x+y, y) steps at once with ${old} mod ${ty} = ${tx}.` })
    } else {
      const old = ty
      ty %= tx
      frames.push({ phase: 'reverse', pythonLine: 6, activeLine: 6, tx, ty, compare: { left: { label: 'ty', value: old }, right: { label: 'tx', value: tx }, op: '>', verdict: 'ty is larger, so undo the (x, x+y) steps by taking the remainder.' },
        why: `ty = ${old} is larger than tx = ${tx}, so the previous point was (${tx}, ${old - tx}) or further back. Taking ${old} mod ${tx} undoes all of those subtractions at once, leaving ty = ${ty}.`,
        message: `ty = ${old} is larger than tx = ${tx}: undo many (x, x+y) steps at once with ${old} mod ${tx} = ${ty}.` })
    }
  }
  let result, message, line, why, compare = null
  if (tx === sx && ty === sy) { result = true; message = `Reached the start (${sx}, ${sy}).`; line = 9; why = `The loop stops here because the back-tracked point (${tx}, ${ty}) equals the start (${sx}, ${sy}). The start is reachable.` }
  else if (tx === sx) { result = ty > sy && (ty - sy) % tx === 0; message = `x matches at ${tx}. Only y can still change, by multiples of x: need ty = ${ty} greater than sy = ${sy} and (${ty} - ${sy}) divisible by ${tx}: ${result}.`; line = 10
    compare = { left: { label: 'ty', value: ty }, right: { label: 'sy', value: sy }, op: '>', verdict: `Then (${ty} - ${sy}) must be divisible by ${tx}: ${result}.` }
    why = `The loop stops here because tx = ${tx} already equals sx. Only y can still change, by multiples of x, so we need ty to be above sy and the gap ${ty} - ${sy} to be a multiple of ${tx}. The result is ${result}.` }
  else if (ty === sy) { result = tx > sx && (tx - sx) % ty === 0; message = `y matches at ${ty}. Only x can still change, by multiples of y: need tx = ${tx} greater than sx = ${sx} and (${tx} - ${sx}) divisible by ${ty}: ${result}.`; line = 11
    compare = { left: { label: 'tx', value: tx }, right: { label: 'sx', value: sx }, op: '>', verdict: `Then (${tx} - ${sx}) must be divisible by ${ty}: ${result}.` }
    why = `The loop stops here because ty = ${ty} already equals sy. Only x can still change, by multiples of y, so we need tx to be above sx and the gap ${tx} - ${sx} to be a multiple of ${ty}. The result is ${result}.` }
  else { result = false; message = `Stopped at (${tx}, ${ty}) without matching either start coordinate (or tx = ty, which has no parent): unreachable.`; line = 12
    why = `The loop stops here because (${tx}, ${ty}) matches neither start coordinate, and when tx = ty there is no unique parent to walk back to. No forward path can reach the start, so the answer is false.` }
  frames.push({ phase: 'finish', pythonLine: line, activeLine: line, tx, ty, compare, why, message })
  frames.push({ phase: 'done', pythonLine: line, activeLine: line, tx, ty, compare: null, why: `The walk back is finished and the answer is ${result}.`, message: `Answer: ${result}.` })
  return { input: { sx, sy, tx: tx0, ty: ty0 }, result, frames }
}
export const code = `function reachingPoints(sx, sy, tx, ty) {
  while (tx > sx && ty > sy && tx !== ty) {
    if (tx > ty) {
      tx %= ty
    } else {
      ty %= tx
    }
  }
  if (tx === sx && ty === sy) return true
  if (tx === sx) return ty > sy && (ty - sy) % tx === 0
  if (ty === sy) return tx > sx && (tx - sx) % ty === 0
  return false
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def reaching_points(sx, sy, tx, ty):
    while tx > sx and ty > sy and tx != ty:
        if tx > ty:
            tx %= ty
        else:
            ty %= tx
    if tx == sx and ty == sy:
        return True
    if tx == sx:
        return ty > sy and (ty - sy) % tx == 0
    if ty == sy:
        return tx > sx and (tx - sx) % ty == 0
    return False
`
