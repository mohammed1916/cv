// Rotating the array by one step moves the last element to the front. That changes F by the total sum
// minus n times the moved value, so each rotation costs O(1) after computing F(0) once.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the length n of the array.' },
  { id: 'sum', label: 'Total sum', description: 'The total sum changes by the same amount on every rotation.' },
  { id: 'initial', label: 'F(0)', description: 'Compute F(0) = sum of i × nums[i] once.' },
  { id: 'loop', label: 'Rotate by one', description: 'Move the last element to the front, which is the next rotation k.' },
  { id: 'update', label: 'Update F(k)', description: 'F(k) = F(k-1) + total − n × moved value.' },
  { id: 'compare', label: 'Keep best', description: 'Keep the largest F seen so far.' },
  { id: 'done', label: 'Done', description: 'Every rotation has been checked.' },
]

// Official constraints (unverified against local raw statement): n == nums.length, 1 <= n <= 10^5,
// -100 <= nums[i] <= 100. Visual limit (labelled): at most 12 numbers, so every rotation can be drawn.
export const VISUAL_LIMIT = 12

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let nums
  if (raw.startsWith('[')) {
    try { nums = JSON.parse(raw) } catch { throw new Error('Input must be a JSON array or a comma list of integers.') }
  } else {
    nums = raw.split(',').map(part => part.trim()).filter(part => part !== '').map(Number)
  }
  if (!Array.isArray(nums)) throw new Error('Input must be an array of integers.')
  if (nums.length < 1) throw new Error('The array needs at least one number.')
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} numbers, so every rotation can be drawn.`)
  if (nums.some(value => !Number.isInteger(value) || value < -100 || value > 100)) {
    throw new Error('Each number must be an integer from -100 to 100.')
  }
  return nums
}

export function buildTrace(nums) {
  const frames = []
  const n = nums.length
  const total = nums.reduce((sum, value) => sum + value, 0)
  const rotatedFor = k => Array.from({ length: n }, (_, i) => nums[(i - k + n) % n])
  const fs = []
  let f = 0
  let best = null
  const emit = (phase, activeLine, k, extra, message) => frames.push({
    phase, activeLine, k, n, total,
    rotated: extra.rotated ? [...extra.rotated] : null,
    moved: extra.moved ?? null, movedIndex: extra.movedIndex ?? null,
    prevF: extra.prevF ?? null, f: extra.f ?? f, best: extra.best ?? best,
    fs: [...fs], message,
  })

  emit('start', 2, 0, {}, `Start with n = ${n} and nums = [${nums.join(', ')}].`)
  emit('sum', 3, 0, {}, `Total sum S = ${nums.join(' + ')} = ${total}.`)

  f = nums.reduce((sum, value, i) => sum + i * value, 0)
  fs.push(f)
  best = f
  emit('initial', 4, 0, { rotated: rotatedFor(0), f }, `F(0) = ${nums.map((value, i) => `${i}×${value}`).join(' + ')} = ${f}.`)
  emit('compare', 5, 0, { rotated: rotatedFor(0), f, best }, `Best starts at F(0) = ${best}.`)

  for (let k = 1; k < n; k++) {
    const moved = nums[n - k]
    const prevF = f
    emit('loop', 6, k, { rotated: rotatedFor(k), moved, movedIndex: n - k, prevF, f: prevF, best },
      `Rotation ${k}: the value ${moved} from index ${n - k} moves to the front.`)
    f = prevF + total - n * moved
    fs.push(f)
    emit('update', 7, k, { rotated: rotatedFor(k), moved, movedIndex: n - k, prevF, f, best },
      `F(${k}) = ${prevF} + ${total} − ${n} × ${moved} = ${f}.`)
    best = Math.max(best, f)
    emit('compare', 8, k, { rotated: rotatedFor(k), moved, movedIndex: n - k, prevF, f, best },
      `Best is now ${best}${f === best && f > prevF ? ' (new maximum)' : ''}.`)
  }

  emit('done', 9, n - 1, { rotated: rotatedFor(n - 1), f, best }, `Done. The maximum F(k) is ${best}.`)
  return { input: nums, result: best, frames }
}

export const code = [
  'FUNCTION maxRotateFunction(nums)',
  '  n ← length(nums)',
  '  total ← SUM(nums)',
  '  f ← SUM of i × nums[i] for i = 0..n−1',
  '  best ← f',
  '  FOR k ← 1 TO n − 1',
  '    f ← f + total − n × nums[n − k]',
  '    best ← MAX(best, f)',
  '  RETURN best',
]

export const python = `def max_rotate_function(nums):
    n = len(nums)
    total = sum(nums)
    f = sum(i * value for i, value in enumerate(nums))
    best = f
    for k in range(1, n):
        f = f + total - n * nums[n - k]
        best = max(best, f)
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
