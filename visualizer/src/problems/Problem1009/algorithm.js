export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"n": 5}.')
  const { n } = input
  if (!Number.isInteger(n) || n < 0 || n > 1000000000) throw new Error('n must be an integer from 0 to 1000000000.')
  return { n }
}

export function buildTrace({ n }) {
  const width = Math.max(1, n.toString(2).length)
  const bits = n.toString(2).padStart(width, '0')
  const frames = []
  frames.push({ phase: 'start', activeLine: L('const width ='), pythonLine: P('width = max'), message: `n = ${n} is written as ${bits} with ${width} binary digit(s). Zero keeps its single digit.`, state: { bits, flipped: '', position: -1, width }, why: 'We flip each written binary digit and repeat until every digit is done, then read the result as base 10. Write n in binary first, so every digit can be flipped one at a time.', compare: { left: { label: 'Binary digits', value: width }, right: { label: 'Minimum width', value: 1 }, op: '>=', verdict: 'At least one digit is kept, even for zero.' } })
  let flipped = ''
  for (let i = 0; i < bits.length; i++) {
    const flip = bits[i] === '0' ? '1' : '0'
    flipped += flip
    frames.push({ phase: 'flip', activeLine: L('for (const bit of bits)'), pythonLine: P('flipped += '), message: `Digit ${i + 1} is ${bits[i]}, so the complement digit is ${flip}.`, state: { bits, flipped, position: i, width }, why: `Digit ${i + 1} is ${bits[i]}, so it becomes ${flip}; the width stays ${width} digit(s).`, compare: { left: { label: `Digit ${i + 1}`, value: bits[i] }, right: { label: 'Zero', value: '0' }, op: '===', verdict: flip === '1' ? 'Zero, so the complement digit is 1.' : 'One, so the complement digit is 0.' } })
  }
  frames.push({ phase: 'flip', activeLine: L('for (const bit of bits)'), pythonLine: P('for bit in bits'), message: `Stop: all ${bits.length} written digits are flipped.`, state: { bits, flipped, position: -1, width }, why: `The loop stops here because all ${bits.length} written digits have been flipped, so the flipped string is complete.`, compare: { left: { label: 'Flipped digits', value: flipped.length }, right: { label: 'Written digits', value: bits.length }, op: '===', verdict: 'Equal, so no digit is left to flip.' } })
  const result = parseInt(flipped, 2)
  frames.push({ phase: 'done', activeLine: L('return parseInt(flipped, 2)'), pythonLine: P('return int'), message: `Complemented digits ${flipped} read as ${result}.`, state: { bits, flipped, position: -1, width }, why: `Reading ${flipped} in base 2 gives ${result}, the complement of ${n}.`, compare: { left: { label: 'Flipped digits', value: flipped.length }, right: { label: 'Width', value: width }, op: '===', verdict: 'The flipped string keeps the original width.' } })
  return { input: { n }, result, frames }
}

export const code = `function bitwiseComplement(n) {
  const width = Math.max(1, n.toString(2).length)
  const bits = n.toString(2).padStart(width, '0')
  let flipped = ''
  for (const bit of bits) {
    flipped += bit === '0' ? '1' : '0'
  }
  return parseInt(flipped, 2)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def bitwise_complement(n):
    width = max(1, n.bit_length())
    bits = format(n, f"0{width}b")
    flipped = ""
    for bit in bits:
        flipped += "1" if bit == "0" else "0"
    return int(flipped, 2)
`
