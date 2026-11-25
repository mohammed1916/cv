// Hamming distance: XOR marks the differing bits, then the set bits of the XOR are counted.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the two integers x and y.' },
  { id: 'xor', label: 'XOR', description: 'z holds x XOR y: a 1 bit exactly where x and y differ.' },
  { id: 'init', label: 'Initialize count', description: 'No differing position has been counted yet.' },
  { id: 'check', label: 'Check z', description: 'Keep going while z still has a set bit.' },
  { id: 'read', label: 'Read lowest bit', description: 'The lowest bit of z says whether this position differs.' },
  { id: 'count', label: 'Count bit', description: 'Add the lowest bit to count: adds 0 or 1.' },
  { id: 'shift', label: 'Shift', description: 'Move z right so the next position becomes the lowest bit.' },
  { id: 'done', label: 'Complete', description: 'Return the number of differing positions.' },
]

// Official constraint, verified in local-reference/leetcode/raw/hamming-distance.json: 0 <= x, y <= 2^31 - 1.
const MAX_VALUE = 2 ** 31 - 1

export function parseInput(text) {
  const numbers = String(text ?? '').match(/-?\d+/g)
  if (!numbers || numbers.length !== 2) throw new Error('Enter two integers, for example "341, 682".')
  const [x, y] = numbers.map(Number)
  if (x < 0 || y < 0 || x > MAX_VALUE || y > MAX_VALUE) throw new Error('Both integers must be between 0 and 2^31 - 1.')
  return { x, y }
}

export function buildTrace({ x, y }) {
  const frames = []
  let z = x ^ y
  let count = 0
  let position = 0
  const push = fields => frames.push({ x, y, z, count, position, lowest: null, ...fields })

  push({ phase: 'start', activeLine: 1, z: null, message: `Compare x = ${x} and y = ${y}.` })
  push({ phase: 'xor', activeLine: 2, message: `z = x XOR y = ${z} (binary ${z.toString(2)}). Each 1 bit marks a differing position.` })
  push({ phase: 'init', activeLine: 3, count: 0, message: 'Start the count at 0.' })

  for (;;) {
    push({
      phase: 'check', activeLine: 4,
      message: z > 0 ? `z = ${z} is above 0, so read its lowest bit.` : 'z = 0, so no set bits remain. Stop.',
    })
    if (z === 0) break

    const lowest = z & 1
    push({ phase: 'read', activeLine: 5, lowest, message: `Lowest bit of z is ${lowest} at position ${position}.` })

    count += lowest
    push({
      phase: 'count', activeLine: 6, lowest,
      message: lowest ? `Position ${position} differs: count becomes ${count}.` : `Position ${position} matches: count stays ${count}.`,
    })

    z >>= 1
    position += 1
    push({ phase: 'shift', activeLine: 7, lowest: null, message: `Shift z right: position ${position} is now the lowest bit.` })
  }

  push({ phase: 'done', activeLine: 8, z: 0, count, lowest: null, message: `Return ${count}: the Hamming distance.` })
  return { input: { x, y }, result: count, frames }
}

export const code = [
  'FUNCTION hammingDistance(x, y)',
  '  z ← x XOR y',
  '  count ← 0',
  '  WHILE z > 0 DO',
  '    lowest ← z AND 1',
  '    count ← count + lowest',
  '    z ← z SHIFT RIGHT 1',
  '  RETURN count',
]

export const python = `def hamming_distance(x, y):
    z = x ^ y
    count = 0
    while z > 0:
        lowest = z & 1
        count += lowest
        z >>= 1
    return count`

// Pseudocode line -> Python line. The two sides share the same statement order.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
