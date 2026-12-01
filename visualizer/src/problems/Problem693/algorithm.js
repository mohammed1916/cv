export function parseInput(text) {
  const n = JSON.parse(text)
  if (!Number.isInteger(n) || n < 1 || n > 2147483647) throw new Error('Enter a JSON integer from 1 to 2,147,483,647.')
  return n
}

// Write n in binary. The number alternates exactly when no two neighbouring bits are equal.
export function buildTrace(n) {
  const bits = n.toString(2)
  const frames = [{ phase: 'start', bits, i: null, result: null, activeLine: L('const bits = '), pythonLine: P('bits = bin('), why: `We write ${n} in binary as ${bits}, then check each neighbouring pair of digits from left to right.`, message: `${n} is ${bits} in binary.` }]
  let result = true
  for (let i = 1; i < bits.length; i++) {
    if (bits[i] === bits[i - 1]) {
      result = false
      frames.push({ phase: 'fail', bits, i, result, activeLine: L('return false'), pythonLine: P('return False'), why: `The loop stops here because bit ${i - 1} and bit ${i} are both ${bits[i]}. Two equal neighbours break the pattern, so the answer is false.`, compare: { left: { label: `bit ${i - 1}`, value: bits[i - 1] }, right: { label: `bit ${i}`, value: bits[i] }, op: '=', verdict: 'Equal neighbours, so the digits do not alternate.' }, message: `Bits ${i - 1} and ${i} are both ${bits[i]}: not alternating.` })
      break
    }
    frames.push({ phase: 'pair', bits, i, result: null, activeLine: L('if (bits[i] === bits[i - 1])'), pythonLine: P('if bits[i] == bits[i - 1]'), why: `Bit ${i - 1} and bit ${i} differ, so this pair keeps the alternation. We move on to the next pair.`, compare: { left: { label: `bit ${i - 1}`, value: bits[i - 1] }, right: { label: `bit ${i}`, value: bits[i] }, op: '≠', verdict: 'Different neighbours, so keep checking.' }, message: `Bits ${i - 1} and ${i} are ${bits[i - 1]} and ${bits[i]}: they differ.` })
  }
  if (result) frames.push({ phase: 'done', bits, i: null, result, activeLine: L('return true'), pythonLine: P('return True'), why: 'The loop stops here because it reached the last digit without finding an equal pair. Every neighbouring pair differs, so the digits alternate and the answer is true.', message: 'Every neighbouring pair differs.' })
  return { input: n, result, frames }
}

const SOURCE = `function hasAlternatingBits(n) {
  const bits = n.toString(2)
  for (let i = 1; i < bits.length; i++) {
    if (bits[i] === bits[i - 1]) return false
  }
  return true
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def has_alternating_bits(n):
    bits = bin(n)[2:]
    for i in range(1, len(bits)):
        if bits[i] == bits[i - 1]:
            return False
    return True`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
