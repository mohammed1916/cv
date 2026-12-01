export function parseInput(text) {
  const data = JSON.parse(text)
  const { nums, k } = data ?? {}
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 16 || nums.some(v => !Number.isInteger(v) || v < 1 || v > 10000)) throw new Error('nums must be 1–16 integers from 1 to 10,000 (the search places every number).')
  if (!Number.isInteger(k) || k < 1 || k > nums.length) throw new Error('k must be an integer from 1 to the length of nums.')
  return { nums, k }
}

// The bucket sum must be total / k. Place the largest numbers first and backtrack when a bucket cannot take one.
// Buckets with equal sums are interchangeable, so only the first of them is tried.
// The search tree has one node per bucket choice: chosen (placed), or pruned (bucket full / equal-sum bucket skipped).
export function buildTrace({ nums, k }) {
  const total = nums.reduce((a, b) => a + b, 0)
  const sorted = [...nums].sort((a, b) => b - a)
  const tree = [{ id: 0, parentId: null, depth: 0, decision: null, choice: 'start', subtitle: 'no numbers placed', status: 'waiting' }]
  const returnedIds = []
  const frames = [{ phase: 'start', index: null, sums: Array(k).fill(0), target: null, bucket: null, activeLine: L('const total = '), pythonLine: P('total = sum('), why: `Total ${total} must divide into ${k} buckets with the same sum. Placing the largest numbers first makes dead ends show up early.`, message: 'Split the numbers into k buckets with equal sums.', nodeId: 0, treeCount: tree.length, returnedIds: [] }]
  if (total % k !== 0) {
    frames.push({ phase: 'done', index: null, sums: Array(k).fill(0), target: null, bucket: null, result: false, activeLine: L('if (total % k'), pythonLine: P('if total % k'), why: `The loop stops before any search because ${total} mod ${k} is ${total % k}, not 0, so equal buckets are impossible.`, compare: { left: { label: 'Total mod k', value: total % k }, right: { label: 'Needed', value: 0 }, op: '!=', verdict: 'Not equal, so return false.' }, message: `Total ${total} does not split into ${k} equal parts.`, nodeId: 0, treeCount: tree.length, returnedIds: [] })
    return { input: { nums, k }, result: false, frames, tree }
  }
  const target = total / k
  if (sorted[0] > target) {
    frames.push({ phase: 'done', index: null, sums: Array(k).fill(0), target, bucket: null, result: false, activeLine: L('if (sorted[0] > target)'), pythonLine: P('if ordered[0] > target'), why: `The largest number ${sorted[0]} is bigger than the target ${target}, so it can never fit in one bucket. The search stops here.`, compare: { left: { label: 'Largest number', value: sorted[0] }, right: { label: 'Target', value: target }, op: '>', verdict: 'It cannot fit, so return false.' }, message: `${sorted[0]} is larger than the target ${target}.`, nodeId: 0, treeCount: tree.length, returnedIds: [] })
    return { input: { nums, k }, result: false, frames, tree }
  }
  const sums = Array(k).fill(0)
  frames[0].target = target
  const place = (i, parentId) => {
    if (i === sorted.length) return sums.every(s => s === target)
    for (let b = 0; b < k; b++) {
      const partial = `buckets ${sums.join(', ')}`
      if (sums[b] + sorted[i] > target) {
        tree.push({ id: tree.length, parentId, depth: i + 1, decision: 'pruned', choice: `${sorted[i]} → bucket ${b + 1}`, subtitle: partial, pruneReason: 'bucket would overflow', status: 'waiting' })
        continue
      }
      if (b > 0 && sums[b] === sums[b - 1]) {
        tree.push({ id: tree.length, parentId, depth: i + 1, decision: 'pruned', choice: `${sorted[i]} → bucket ${b + 1}`, subtitle: partial, pruneReason: 'same sum as an earlier bucket', status: 'waiting' })
        continue
      }
      sums[b] += sorted[i]
      const nodeId = tree.length
      tree.push({ id: nodeId, parentId, depth: i + 1, decision: 'chosen', choice: `${sorted[i]} → bucket ${b + 1}`, subtitle: `buckets ${sums.join(', ')}`, status: 'waiting' })
      frames.push({ phase: 'place', index: i, sums: [...sums], target, bucket: b, activeLine: L('sums[b] += sorted[i]'), pythonLine: P('sums[b] += ordered[i]'), why: `${sorted[i]} goes into bucket ${b + 1}, which had room. Its sum is now ${sums[b]} against the target ${target}, so the search moves on to the next number.`, compare: { left: { label: 'Bucket sum', value: sums[b] }, right: { label: 'Target', value: target }, op: sums[b] === target ? '=' : '<', verdict: sums[b] === target ? 'The bucket is full.' : 'There is still room.' }, message: `Put ${sorted[i]} into bucket ${b + 1}: sum ${sums[b]} of ${target}.`, nodeId, treeCount: tree.length, returnedIds: [...returnedIds] })
      if (place(i + 1, nodeId)) return true
      sums[b] -= sorted[i]
      tree[nodeId].status = 'returned'
      returnedIds.push(nodeId)
      frames.push({ phase: 'undo', index: i, sums: [...sums], target, bucket: b, activeLine: L('sums[b] -= sorted[i]'), pythonLine: P('sums[b] -= ordered[i]'), why: `Backtrack: the placements below ${sorted[i]} led to a dead end, so ${sorted[i]} comes back out of bucket ${b + 1} and the next bucket is tried.`, message: `Bucket ${b + 1} cannot finish with ${sorted[i]}: take it back out.`, nodeId, treeCount: tree.length, returnedIds: [...returnedIds] })
    }
    return false
  }
  const result = place(0, 0)
  frames.push({ phase: 'done', index: null, sums: [...sums], target, bucket: null, result, activeLine: L('return place(0)'), pythonLine: P('return place(0)'), why: result ? 'The loop stops here because every number is placed and every bucket holds the target sum.' : 'The search stops here because every placement has been backtracked: no assignment fills every bucket.', message: result ? 'Every bucket reached the target.' : 'No assignment reaches the target in every bucket.', nodeId: null, treeCount: tree.length, returnedIds: [...returnedIds] })
  return { input: { nums, k }, result, frames, tree }
}

const SOURCE = `function canPartitionKSubsets(nums, k) {
  const total = nums.reduce((a, b) => a + b, 0)
  if (total % k !== 0) return false
  const target = total / k
  const sorted = [...nums].sort((a, b) => b - a)
  if (sorted[0] > target) return false
  const sums = Array(k).fill(0)
  const place = i => {
    if (i === sorted.length) return sums.every(s => s === target)
    for (let b = 0; b < k; b++) {
      if (sums[b] + sorted[i] > target) continue
      if (b > 0 && sums[b] === sums[b - 1]) continue
      sums[b] += sorted[i]
      if (place(i + 1)) return true
      sums[b] -= sorted[i]
    }
    return false
  }
  return place(0)
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def can_partition_k_subsets(nums, k):
    total = sum(nums)
    if total % k != 0:
        return False
    target = total // k
    ordered = sorted(nums, reverse=True)
    if ordered[0] > target:
        return False
    sums = [0] * k

    def place(i):
        if i == len(ordered):
            return all(s == target for s in sums)
        for b in range(k):
            if sums[b] + ordered[i] > target:
                continue
            if b > 0 and sums[b] == sums[b - 1]:
                continue
            sums[b] += ordered[i]
            if place(i + 1):
                return True
            sums[b] -= ordered[i]
        return False

    return place(0)`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
