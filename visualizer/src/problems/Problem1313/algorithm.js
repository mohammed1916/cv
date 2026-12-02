export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty output list.' },
  { id: 'pair', label: 'Read pair', description: 'The pair is [frequency, value]: the frequency comes first, then the value.' },
  { id: 'emit', label: 'Emit copies', description: 'Append the value to the output once for each copy the frequency asks for.' },
  { id: 'done', label: 'Complete', description: 'Every pair has been expanded, in order.' },
]

export const examples = [
  { label: 'Two pairs', input: '[3,1,2,4]' },
  { label: 'Mixed run lengths', input: '[2,5,1,7,3,9]' },
    { label: "Single pair", input: "[1,1]" },
    { label: "Same pair twice", input: "[2,9,2,9]" },
    { label: "Largest frequency and value", input: "[100,100]" },
    { label: "Long run: 50 pairs", input: "[4,42,3,30,3,1,3,64,4,43,4,9,5,46,1,25,6,36,2,28,3,60,4,47,2,97,1,30,4,73,1,52,5,49,3,70,6,43,6,49,4,40,1,25,6,20,4,36,1,76]" },
]

export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 2 || nums.length > 100 || nums.length % 2 !== 0) throw new Error('Use a JSON array with an even number of values, from 2 to 100 values, such as [1,2,3,4].')
  for (let i = 0; i < nums.length; i += 2) {
    if (!Number.isInteger(nums[i]) || nums[i] < 1 || nums[i] > 100) throw new Error(`Each frequency must be 1 to 100; ${nums[i]} is not valid.`)
    if (!Number.isInteger(nums[i + 1]) || nums[i + 1] < 1 || nums[i + 1] > 100) throw new Error(`Each value must be 1 to 100; ${nums[i + 1]} is not valid.`)
  }
  return nums
}

export function buildTrace(nums) {
  const out = []
  const snap = (pair, extra = {}) => ({ nums, pair, out: [...out], ...extra })
  const frames = [{ phase: 'start', activeLine: L('const out = []'), pythonLine: P('out = []'), snapshot: snap(null),
    why: 'The output starts empty, because nothing has been expanded until the first pair is read.',
    compare: null,
    message: `Read ${nums.length / 2} pairs from the list, left to right.` }]
  for (let i = 0; i < nums.length; i += 2) {
    const freq = nums[i]
    const val = nums[i + 1]
    frames.push({ phase: 'pair', activeLine: L('const freq = nums[i]'), pythonLine: P('freq = nums[i]'), snapshot: snap(i, { freq, val }),
      why: 'The first number of the pair is the frequency, so it sets how many copies of the second number the output needs.',
      compare: null,
      message: `Pair ${i / 2 + 1}: frequency ${freq}, value ${val}.` })
    for (let k = 0; k < freq; k++) {
      out.push(val)
      const copies = k + 1
      frames.push({ phase: 'emit', activeLine: L('out.push(val)'), pythonLine: P('out.append(val)'), snapshot: snap(i, { freq, val, copy: copies }),
        why: 'Each copy is one push of the value, so the inner loop repeats until the pair has written as many copies as its frequency.',
        compare: { left: { label: 'Copies written', value: copies }, right: { label: 'Frequency', value: freq }, op: '<=',
          verdict: copies < freq ? 'Fewer copies than the frequency, so the loop writes another.' : 'All copies are written, so the next pair is read.' },
        message: `Append ${val} (copy ${copies} of ${freq}).` })
    }
  }
  frames.push({ phase: 'done', activeLine: L('return out'), pythonLine: P('return out'), snapshot: snap(null),
    why: 'Every pair has been read in order, so the output holds every expanded value in its final order.',
    compare: null,
    message: `Return the ${out.length}-value list.`, result: out })
  return { input: nums, result: out, frames }
}

export const code = `function decompressRLElist(nums) {
  const out = []
  for (let i = 0; i < nums.length; i += 2) {
    const freq = nums[i]
    const val = nums[i + 1]
    for (let k = 0; k < freq; k++) out.push(val)
  }
  return out
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def decompress_rle_list(nums):
    out = []
    for i in range(0, len(nums), 2):
        freq = nums[i]
        val = nums[i + 1]
        for k in range(freq):
            out.append(val)
    return out
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
