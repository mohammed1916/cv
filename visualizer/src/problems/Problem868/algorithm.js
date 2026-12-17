export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object.')
  const { n } = data
  if (!Number.isSafeInteger(n) || n < 1 || n > 1000000000) throw new Error('n must be a positive integer at most one billion.')
  return { n }
}

// Only the previous 1 matters: zeros stretch the distance but never become an endpoint.
export function buildTrace({ n }) {
  const bits = n.toString(2)
  const chars = [...bits]
  const marks = {}
  const gaps = []
  let last = -1
  let best = 0
  let bestPair = null
  const frames = [{
    sequence: chars, index: -1, metrics: { n, binary: bits, lastOne: 'none', longestGap: 0 },
    phase: 'start', activeLine: 1,
    message: `Write ${n} in binary: ${bits}. We want the largest distance between two neighboring 1 bits.`,
  }]
  chars.forEach((bit, i) => {
    let message
    let line = 3
    if (bit === '1') {
      if (last >= 0) {
        const gap = i - last
        gaps.push([last, i, gap])
        if (gap > best) { best = gap; bestPair = [last, i] }
        message = `Bit ${i} is a 1; the previous 1 was at ${last}, so this gap is ${i} - ${last} = ${gap}. Longest so far: ${best}.`
        line = 5
      } else {
        message = `Bit ${i} is the first 1; remember its position, there is no gap yet.`
        line = 6
      }
      marks[i] = 'one'
      last = i
    } else {
      message = last >= 0 ? `Bit ${i} is 0: the run since the last 1 (at ${last}) grows to ${i - last}, but 0s are never endpoints.` : `Bit ${i} is 0 and no 1 has been seen.`
    }
    const shown = { ...marks }
    if (bestPair) { shown[bestPair[0]] = 'best start'; shown[bestPair[1]] = 'best end' }
    frames.push({
      sequence: chars, index: i, marks: shown,
      window: last >= 0 ? [last, i] : undefined,
      table: gaps.map(([from, to, gap]) => [from, to, gap]),
      tableHeaders: ['Previous 1', 'This 1', 'Gap'],
      tableCaption: 'Distances between neighboring 1 bits',
      metrics: { bit: Number(bit), position: i, lastOne: last >= 0 ? last : 'none', longestGap: best },
      phase: 'update', activeLine: line, message,
    })
  })
  frames.push({ ...frames.at(-1), phase: 'done', activeLine: 9, result: best, message: `Return ${best}${best === 0 ? ': fewer than two 1 bits, so no gap exists.' : '.'}` })
  return { input: { n }, result: best, frames }
}

export const phases = [
  { id: 'start', label: 'Set up', description: 'Convert n to binary and prepare to remember only the previous 1.' },
  { id: 'inspect', label: 'Decide', description: 'Only the previous one is needed; zero runs create distance but do not become endpoints.' },
  { id: 'update', label: 'Read a bit', description: 'On a 1, measure its distance to the previous 1, update the best, then move the marker here.' },
  { id: 'done', label: 'Return', description: 'Return the largest gap, or 0 when there are fewer than two 1 bits.' },
]

export const code = `let last = -1, best = 0
const bits = n.toString(2)
for (let i = 0; i < bits.length; i++) {
  if (bits[i] === '1') {
    if (last >= 0) best = Math.max(best, i - last)
    last = i
  }
}
return best`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def solve(n):
    previous = None
    best = 0
    for index, bit in enumerate(bin(n)[2:]):
        if bit == '1':
            if previous is not None:
                best = max(best, index - previous)
            previous = index
    return best`
