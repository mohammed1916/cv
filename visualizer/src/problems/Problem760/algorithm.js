export function parseInput(text) {
  const spec = JSON.parse(text)
  const { nums1, nums2 } = spec
  if (!Array.isArray(nums1) || !Array.isArray(nums2) || nums1.length !== nums2.length || nums1.length < 1 || nums1.length > 20) {
    throw new Error('Use two arrays of the same length, 1 to 20.')
  }
  const integers = [...nums1, ...nums2].every(v => Number.isInteger(v) && Math.abs(v) <= 100)
  if (!integers) throw new Error('Values are integers from -100 to 100.')
  const sorted = a => [...a].sort((x, y) => x - y).join(',')
  if (sorted(nums1) !== sorted(nums2)) throw new Error('nums2 must be a permutation of nums1.')
  return spec
}

export function buildTrace(spec) {
  const { nums1, nums2 } = spec
  const positions = new Map()
  nums2.forEach((v, i) => {
    if (!positions.has(v)) positions.set(v, [])
    positions.get(v).push(i)
  })
  const mapping = []
  // Additive teaching field: unused nums2 positions per value at this frame.
  const snapshot = () => [...positions].map(([value, list]) => ({ value, positions: [...list] }))
  const frames = [{ remaining: snapshot(), phase: 'index', activeLine: L('const positions = new Map()'), pythonLine: 2, i: null, value: null, index: null, mapping: [], compare: null, why: 'We do this step and repeat it until every value of nums1 has its partner index in nums2. First, record every position of each value in nums2, in order, so repeated values keep a list of spots.', message: 'Record where each value sits in nums2. A repeated value takes its positions in order.' }]
  nums1.forEach((v, i) => {
    const index = positions.get(v).shift()
    mapping.push(index)
    frames.push({ remaining: snapshot(), taken: index, phase: 'map', activeLine: L('mapping.push(positions'), pythonLine: 7, i, value: v, index, mapping: [...mapping], compare: null, why: `Position ${i} of nums1 holds ${v}. ${v} has a list of positions in nums2, and its first unused one is ${index}, so ${index} is pushed and removed from the list for the next ${v}.`, message: `${v} at position ${i} of nums1 maps to index ${index} of nums2.` })
  })
  frames.push({ remaining: snapshot(), phase: 'done', activeLine: L('return mapping'), pythonLine: 8, i: null, value: null, index: null, mapping: [...mapping], compare: null, why: `The loop stops here because every position of nums1 has been mapped. The mapping is ${mapping.join(', ')}.`, message: `The mapping is ${mapping.join(', ')}.` })
  return { input: spec, nums1, nums2, result: mapping, frames }
}

export const code = `function anagramMappings(nums1, nums2) {
  const positions = new Map()
  nums2.forEach((v, i) => {
    if (!positions.has(v)) positions.set(v, [])
    positions.get(v).push(i)
  })
  const mapping = []
  for (const v of nums1) mapping.push(positions.get(v).shift())
  return mapping
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def anagram_mappings(nums1, nums2):
    positions = {}
    for i, v in enumerate(nums2):
        positions.setdefault(v, []).append(i)
    mapping = []
    for v in nums1:
        mapping.append(positions[v].pop(0))
    return mapping`
