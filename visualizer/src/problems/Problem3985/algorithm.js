export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj !== 'object' || !Array.isArray(obj.nums)) throw new Error('Use an object with a nums array.')
  const { nums } = obj
  if (nums.length < 1 || nums.length > 12) throw new Error('Use 1 to 12 numbers for the visualization.')
  if (nums.some(v => !Number.isInteger(v) || v < 1 || v > 1000000000)) throw new Error('Each number must be an integer from 1 to 1000000000.')
  return { nums }
}

export function buildTrace(input) {
  const { nums } = input
  const n = nums.length
  const pre = [0]
  for (const v of nums) pre.push(pre[pre.length - 1] + v)
  const frames = []
  let best = null
  frames.push({ pythonLine: 6, phase: 'start', activeLine: L('set best to nothing'), l: -1, r: -1, sum: null, best, message: 'No palindrome has been found yet.' })
  for (let c = 0; c < 2 * n - 1; c++) {
    let l = Math.floor(c / 2)
    let r = l + (c % 2)
    frames.push({ pythonLine: 9, phase: 'center', activeLine: L('for each center'), l, r, sum: null, best, message: `Start at the center with ends ${l} and ${r}.` })
    while (l >= 0 && r < n && nums[l] === nums[r]) {
      const sum = pre[r + 1] - pre[l]
      if (best === null || sum > best) best = sum
      frames.push({ pythonLine: 12, phase: 'match', activeLine: L('record the sum'), l, r, sum, best, message: `nums[${l}..${r}] is a palindrome with sum ${sum}.` })
      l--
      r++
    }
  }
  frames.push({ pythonLine: 16, phase: 'done', activeLine: L('return best'), l: -1, r: -1, sum: null, best, message: `Largest palindromic subarray sum: ${best}.` })
  return { input, result: best, frames }
}

export const code = `largest palindromic subarray sum of nums
  set best to nothing
  for each center from 0 to 2n-2 do
    set l and r to the two ends of that center
    while l is inside nums and r is inside nums and nums[l] equals nums[r] do
      record the sum of nums from l to r in best
      move l one step left and r one step right
  return best`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def largest_palindromic_subarray_sum(nums):
    n = len(nums)
    pre = [0]
    for v in nums:
        pre.append(pre[-1] + v)
    best = None
    for c in range(2 * n - 1):
        l = c // 2
        r = l + c % 2
        while l >= 0 and r < n and nums[l] == nums[r]:
            total = pre[r + 1] - pre[l]
            if best is None or total > best:
                best = total
            l -= 1
            r += 1
    return best
`

const manacherPython = `def largest_palindromic_subarray_sum(nums):
    n = len(nums)
    if n == 0:
        return None
    pre = [0]
    for v in nums:
        pre.append(pre[-1] + v)
    # Interleave gaps: t[2k + 1] is nums[k]; even slots are empty gaps that match each other.
    t = [None] * (2 * n + 1)
    for k, v in enumerate(nums):
        t[2 * k + 1] = v
    m = len(t)
    radius = [0] * m
    centre, right = 0, 0
    for i in range(m):
        if i < right:
            radius[i] = min(right - i, radius[2 * centre - i])
        while i - radius[i] - 1 >= 0 and i + radius[i] + 1 < m and t[i - radius[i] - 1] == t[i + radius[i] + 1]:
            radius[i] += 1
        if i + radius[i] > right:
            centre, right = i, i + radius[i]
    best = None
    for i in range(m):
        # Only spans whose two ends are real numbers (odd slots) are subarrays of nums.
        rad = radius[i] if (i - radius[i]) % 2 == 1 else radius[i] - 1
        if rad < 0:
            continue
        a, b = i - rad, i + rad
        total = pre[(b - 1) // 2 + 1] - pre[(a - 1) // 2]
        if best is None or total > best:
            best = total
    return best
`

const intervalPython = `def largest_palindromic_subarray_sum(nums):
    n = len(nums)
    if n == 0:
        return None
    pre = [0]
    for v in nums:
        pre.append(pre[-1] + v)
    is_pal = [[False] * n for _ in range(n)]
    best = None
    for length in range(1, n + 1):
        for l in range(n - length + 1):
            r = l + length - 1
            # An interval is a palindrome when its ends match and the inside (l + 1 .. r - 1) is one.
            if nums[l] == nums[r] and (length <= 2 or is_pal[l + 1][r - 1]):
                is_pal[l][r] = True
                total = pre[r + 1] - pre[l]
                if best is None or total > best:
                    best = total
    return best
`

export const alternatives = [
  {
    name: 'Manacher: mirrored radii in linear time',
    intuition: 'Interleave a gap between every pair of numbers so odd and even centres share one scan. Each centre\'s radius is copied from its mirror image whenever the mirror lies inside the rightmost palindrome found so far, so the radius only grows past that boundary. Each palindrome\'s ends are then checked for real numbers (not gaps), and since every value is positive the widest valid one for each centre gives its largest sum.',
    time: 'O(n)',
    space: 'O(n)',
    code: manacherPython,
    python: manacherPython,
  },
  {
    name: 'Interval table: palindrome test by sub-interval',
    intuition: 'Build a table where entry [l][r] says whether nums[l..r] is a palindrome. An interval is one when its two ends match and the interval inside them is one too, so the table fills from short intervals to long ones. Every True entry contributes its prefix-sum total to the answer.',
    time: 'O(n^2)',
    space: 'O(n^2)',
    code: intervalPython,
    python: intervalPython,
  },
]

