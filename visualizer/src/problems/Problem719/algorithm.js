export function parseInput(text) {
  const data = JSON.parse(text)
  const { nums, k } = data ?? {}
  if (!Array.isArray(nums) || nums.length < 2 || nums.length > 200 || nums.some(v => !Number.isInteger(v) || v < 0 || v > 1000)) throw new Error('nums must be 2–200 integers from 0 to 1,000.')
  if (!Number.isInteger(k) || k < 1 || k > nums.length * (nums.length - 1) / 2) throw new Error('k must be from 1 to the number of pairs.')
  return { nums, k }
}

// Binary search on the distance d: count pairs with |a − b| ≤ d using two pointers over the sorted array.
export function buildTrace({ nums, k }) {
  const a = [...nums].sort((x, y) => x - y)
  const countUpTo = d => {
    let count = 0, lo = 0
    for (let hi = 0; hi < a.length; hi++) {
      while (a[hi] - a[lo] > d) lo++
      count += hi - lo
    }
    return count
  }
  // Additive: the left boundary chosen for every right index, so scenes can draw each window.
  const windowsUpTo = d => {
    const rows = []
    let left = 0
    for (let right = 0; right < a.length; right++) {
      while (a[right] - a[left] > d) left++
      rows.push({ right, left, added: right - left })
    }
    return rows
  }
  let lo = 0, hi = a[a.length - 1] - a[0]
  const frames = [{ phase: 'start', pythonLine: 3, lo, hi, mid: null, count: null, activeLine: 2, sorted: a,
    why: `We guess a distance, count the pairs that fit, and repeat, halving the range until lo equals hi. The answer is the smallest distance with at least ${k} pairs inside it. The range runs from 0 to ${hi}.`,
    message: `Search distances in [0, ${hi}] for the ${k}th smallest pair distance.` }]
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    const count = countUpTo(mid)
    const enough = count >= k
    frames.push({ phase: 'count', pythonLine: enough ? 12 : 14, lo, hi, mid, count, activeLine: 9, sorted: a, windows: windowsUpTo(mid), enough,
      compare: { left: { label: `pairs within ${mid}`, value: count }, right: { label: 'k', value: k }, op: enough ? '>=' : '<', verdict: enough ? 'Enough pairs, so the answer is at most mid.' : 'Too few pairs, so the answer is above mid.' },
      why: `Counting pairs with gap at most ${mid} gives ${count}. ${enough ? `That reaches k = ${k}, so hi moves down to ${mid}.` : `That is short of k = ${k}, so lo moves up to ${mid + 1}.`}`,
      message: `mid ${mid}: ${count} pair${count === 1 ? '' : 's'} within distance ${mid}; ${enough ? 'enough, search lower' : 'too few, search higher'}.` })
    if (enough) hi = mid
    else lo = mid + 1
  }
  frames.push({ phase: 'done', pythonLine: 15, lo, hi, mid: null, count: null, result: lo, activeLine: 11, sorted: a,
    compare: { left: { label: 'lo', value: lo }, right: { label: 'hi', value: hi }, op: '=', verdict: 'The range has collapsed to one distance.' },
    why: `The loop stops here because lo has reached hi, so the range is the single distance ${lo}. That is the smallest distance with at least ${k} pairs.`,
    message: `The ${k}th smallest distance is ${lo}.` })
  return { input: { nums, k }, result: lo, frames }
}

export const code = `sort nums into the list a
set lo to 0 and hi to the largest value minus the smallest value
while lo is less than hi
  set mid to the midpoint of lo and hi
  set count and left to 0
  for each right index from the first value to the last
    move left forward while a[right] minus a[left] is greater than mid
    add right minus left to count
  if count is at least k then set hi to mid
  otherwise set lo to mid plus 1
return lo`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def smallest_distance_pair(nums, k):
    a = sorted(nums)
    lo, hi = 0, a[-1] - a[0]
    while lo < hi:
        mid = (lo + hi) // 2
        count, left = 0, 0
        for right in range(len(a)):
            while a[right] - a[left] > mid:
                left += 1
            count += right - left
        if count >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`
