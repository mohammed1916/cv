export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with nothing taken. The rest is the whole array.' },
  { id: 'sort', label: 'Sort', description: 'Order the values from largest to smallest.' },
  { id: 'take', label: 'Take a value', description: 'Move the next largest value into the chosen group.' },
  { id: 'check', label: 'Compare sums', description: 'Compare the chosen sum with the sum of everything not chosen.' },
  { id: 'done', label: 'Complete', description: 'Return the chosen values, which are already in non-increasing order.' },
]

export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 16 || !nums.every(v => Number.isInteger(v) && v >= 1 && v <= 100)) {
    throw new Error('Use a JSON array of 1 to 16 integers from 1 to 100, such as [2, 7, 5, 1].')
  }
  return nums
}

export function buildTrace(nums) {
  const sorted = [...nums].sort((a, b) => b - a)
  const total = nums.reduce((sum, v) => sum + v, 0)
  const taken = []
  let chosen = 0
  const snap = (index, extra = {}) => ({ sorted, index, taken: [...taken], chosen, rest: total - chosen, total, ...extra })
  const frames = [{
    phase: 'start', activeLine: L('const total'), pythonLine: PY('total = sum'), snapshot: snap(null),
    message: `The array sums to ${total}. Nothing is taken yet, so the chosen sum is 0 and the rest is ${total}.`,
    why: `The answer must be a group whose sum beats the sum of the values left out, and the whole array sums to ${total}. Nothing is chosen yet, so we start from an empty group.`,
    compare: null,
  }]
  frames.push({
    phase: 'sort', activeLine: L('sort('), pythonLine: PY('for value in'), snapshot: snap(null),
    message: `Largest first: ${sorted.join(', ')}. Taking the largest values gives the biggest chosen sum for each group size.`,
    why: 'For any group size, the largest values give the biggest possible sum, so sorting first lets us build the strongest group one value at a time.',
    compare: null,
  })
  for (let i = 0; i < sorted.length; i++) {
    taken.push(sorted[i])
    chosen += sorted[i]
    frames.push({
      phase: 'take', activeLine: L('taken.push'), pythonLine: PY('taken.append'), snapshot: snap(i),
      message: `Take ${sorted[i]}. The chosen sum is now ${chosen}.`,
      why: `${sorted[i]} is the largest value not yet taken, so adding it raises the chosen sum as much as one more value can.`,
      compare: null,
    })
    const rest = total - chosen
    if (chosen > rest) {
      frames.push({
        phase: 'check', activeLine: L('break'), pythonLine: PY('if chosen'), snapshot: snap(i),
        message: `Chosen ${chosen} is greater than the rest ${rest}, so this shortest group is complete.`,
        why: 'Once the chosen sum beats the sum of the rest, no smaller group can do that with these largest values, so this group is the answer.',
        compare: { left: { label: 'Chosen sum', value: chosen }, right: { label: 'Rest sum', value: rest }, op: '>', verdict: 'Chosen is larger, so the loop stops.' },
      })
      break
    }
    frames.push({
      phase: 'check', activeLine: L('break'), pythonLine: PY('if chosen'), snapshot: snap(i),
      message: `Chosen ${chosen} does not yet beat the rest ${rest}. Keep taking.`,
      why: 'A group that does not yet beat the rest is too weak, so a larger group is needed and the next largest value must be taken.',
      compare: { left: { label: 'Chosen sum', value: chosen }, right: { label: 'Rest sum', value: rest }, op: '>', verdict: 'Not larger, so keep taking.' },
    })
  }
  frames.push({
    phase: 'done', activeLine: L('return taken'), pythonLine: PY('return taken'), snapshot: snap(null),
    message: `Answer: [${taken.join(', ')}]. Its sum is ${chosen}, larger than the other ${total - chosen}.`,
    why: 'The loop has stopped with a group that beats the rest, and it was built from the largest values first, so it is the shortest such group.',
    compare: null,
  })
  return { input: nums, result: taken, frames }
}

export const code = `function minSubsequence(nums) {
  const total = nums.reduce((sum, v) => sum + v, 0)
  const sorted = [...nums].sort((a, b) => b - a)
  const taken = []
  let chosen = 0
  for (const value of sorted) {
    taken.push(value)
    chosen += value
    if (chosen > total - chosen) break
  }
  return taken
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def min_subsequence(nums):
    total = sum(nums)
    chosen = 0
    taken = []
    for value in sorted(nums, reverse=True):
        taken.append(value)
        chosen += value
        if chosen > total - chosen:
            break
    return taken
`
const PY = s => python.split('\n').findIndex(l => l.includes(s)) + 1
