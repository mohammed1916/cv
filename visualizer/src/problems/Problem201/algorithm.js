// Shift both ends right until they are equal: the shared binary prefix is what survives the AND.
// Official constraints (local-reference raw statement): 0 <= left <= right <= 2^31 - 1.
// The old visualizer was a placeholder (no algorithm); this module replaces it.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with shift = 0 and the two ends of the range.' },
  { id: 'compare', label: 'Compare ends', description: 'While the two ends differ, some lowest bit is not shared by every number in the range.' },
  { id: 'shift', label: 'Drop lowest bit', description: 'Shift both ends right to drop the lowest bit, and count the shift.' },
  { id: 'done', label: 'Restore', description: 'Shift the shared prefix back left: that is the AND of the whole range.' },
]

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the range as a JSON array [left, right], for example [600, 639].')
  }
  if (!Array.isArray(values) || values.length !== 2) throw new Error('Input must be an array of exactly two numbers: [left, right].')
  const [left, right] = values
  if (!Number.isInteger(left) || !Number.isInteger(right)) throw new Error('left and right must be integers.')
  if (left < 0 || right > 2 ** 31 - 1 || left > right) throw new Error('The range must satisfy 0 <= left <= right <= 2^31 - 1.')
  return [left, right]
}

export function buildTrace([left0, right0]) {
  const width = Math.max(1, right0.toString(2).length)
  const frames = []
  let left = left0
  let right = right0
  let shift = 0
  const base = () => ({ left, right, shift, width })
  frames.push({ ...base(), phase: 'init', activeLine: 2,
    why: `We shift both ends right and repeat until left and right are equal. Here shift = 0, left = ${left0} and right = ${right0}.`,
    compare: null,
    message: 'Start with shift = 0 and the two ends of the range.' })

  while (true) {
    const equal = left === right
    frames.push({ ...base(), phase: 'compare', activeLine: 3,
      why: equal
        ? `The loop stops here because left = right = ${left}. Every bit above the shift is shared by the whole range, so there is nothing left to drop.`
        : `left = ${left} and right = ${right} differ, so the range crosses a point where some bit changes. That bit is cleared by the AND, so we keep going.`,
      compare: { left: { label: 'left', value: left }, right: { label: 'right', value: right }, op: equal ? '==' : '!=',
        verdict: equal ? 'Equal, so the loop stops.' : 'Different, so shift both ends right.' },
      message: equal ? `left = right = ${left}: every bit above the shift is shared.` : `left = ${left} and right = ${right} differ, so their lowest bit is not shared.` })
    if (left === right) break
    left >>= 1
    right >>= 1
    shift += 1
    frames.push({ ...base(), phase: 'shift', activeLine: 5,
      why: `Shifting both ends right drops their lowest bit. Now left = ${left} and right = ${right}, and shift = ${shift} counts the dropped bits.`,
      compare: null,
      message: `Shift both ends right: left = ${left}, right = ${right}, shift = ${shift}.` })
  }

  const result = left * 2 ** shift
  frames.push({ ...base(), phase: 'done', activeLine: 6,
    why: `Only the shared prefix ${left} is left. Shifting it back left by ${shift} puts its bits in their original places, so AND = ${result}.`,
    compare: null,
    message: `Shift the prefix ${left} back left by ${shift}: AND = ${result}.` })
  return { input: [left0, right0], result, frames }
}

export const code = [
  'FUNCTION rangeBitwiseAnd(left, right)',
  '  shift ← 0',
  '  WHILE left ≠ right',
  '    left ← left >> 1; right ← right >> 1',
  '    shift ← shift + 1',
  '  RETURN left << shift',
]

export const python = `def range_bitwise_and(left, right):
    shift = 0
    while left != right:
        left >>= 1
        right >>= 1
        shift += 1
    return left << shift`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7 }
