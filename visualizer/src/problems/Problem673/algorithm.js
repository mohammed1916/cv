export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 30 || nums.some(v => !Number.isInteger(v) || Math.abs(v) > 1000000)) throw new Error('Enter a JSON array of 1–30 integers from −1,000,000 to 1,000,000 (the table shows every cell).')
  return nums
}

// For each index i, length[i] is the longest increasing subsequence ending at i and count[i] how many have that
// length. Extending a shorter run keeps its count; a tie in length adds to the count.
export function buildTrace(nums) {
  const n = nums.length
  const length = Array(n).fill(1)
  const count = Array(n).fill(1)
  const snapshot = () => [[...length], [...count]]
  const frames = [{ phase: 'start', i: null, j: null, table: snapshot(), activeLine: L('const length = Array'), pythonLine: P('length = [1] * n'), why: 'We compare each value with the earlier values and repeat: if an earlier smaller value can extend a run, we take its length and count. Stop after the last value, then add the counts of the longest runs. Here every value is a run of length 1 with count 1.', compare: null, message: 'Every single value is an increasing run of length 1, counted once.' }]
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        if (length[j] + 1 > length[i]) {
          length[i] = length[j] + 1
          count[i] = count[j]
          frames.push({ phase: 'extend', i, j, table: snapshot(), activeLine: L('length[i] = length[j] + 1'), pythonLine: P('length[i] = length[j] + 1'), why: `${nums[j]} < ${nums[i]}, so the run ending at ${nums[j]} can grow by one into position ${i}. That run is longer than the current length at ${i}, so the length and count at ${i} are replaced.`, compare: { left: { label: 'Run through j', value: length[j] + 1 }, right: { label: 'Length at i', value: length[i] }, op: '=', verdict: 'The longer run is now the best for i, so its count replaces the old one.' }, message: `${nums[j]} < ${nums[i]}: extend the run ending at ${nums[j]}, length ${length[i]}, count ${count[i]}.` })
        } else if (length[j] + 1 === length[i]) {
          count[i] += count[j]
          frames.push({ phase: 'tie', i, j, table: snapshot(), activeLine: L('count[i] += count[j]'), pythonLine: P('count[i] += count[j]'), why: `${nums[j]} < ${nums[i]} also gives a run of length ${length[i]} that ends at ${i}. Two different runs of the same length are both longest-so-far, so their counts add.`, compare: { left: { label: 'Run through j', value: length[j] + 1 }, right: { label: 'Length at i', value: length[i] }, op: '=', verdict: 'Equal lengths, so the counts add.' }, message: `${nums[j]} < ${nums[i]} gives another run of length ${length[i]}: add its count, now ${count[i]}.` })
        }
      }
    }
  }
  const longest = Math.max(...length)
  const result = length.reduce((sum, l, i) => (l === longest ? sum + count[i] : sum), 0)
  frames.push({ phase: 'done', i: null, j: null, table: snapshot(), result, activeLine: L('return'), pythonLine: P('return sum('), why: `The loop stops here because every index has been processed. The longest length is ${longest}; the answer adds the counts of every index that reaches that length.`, compare: null, message: `Longest length ${longest}; ${result} such subsequence(s).` })
  return { input: nums, result, frames }
}

const SOURCE = `function findNumberOfLIS(nums) {
  const n = nums.length
  const length = Array(n).fill(1)
  const count = Array(n).fill(1)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        if (length[j] + 1 > length[i]) {
          length[i] = length[j] + 1
          count[i] = count[j]
        } else if (length[j] + 1 === length[i]) {
          count[i] += count[j]
        }
      }
    }
  }
  const longest = Math.max(...length)
  return length.reduce((sum, l, i) => (l === longest ? sum + count[i] : sum), 0)
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def find_number_of_lis(nums):
    n = len(nums)
    length = [1] * n
    count = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i] = length[j] + 1
                    count[i] = count[j]
                elif length[j] + 1 == length[i]:
                    count[i] += count[j]
    longest = max(length)
    return sum(c for l, c in zip(length, count) if l == longest)`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
