// Two pointers from both ends. The side with the smaller running maximum is the limiting
// wall, so the water above that side's bar can be counted and the pointer moves inward.
export const MAX_FRAMES = 6000

export const phases = [
  { id: 'init', label: 'Start', description: 'Place a pointer at each end and record the highest bar seen on each side.' },
  { id: 'check', label: 'Pointer check', description: 'Continue while the pointers have not met.' },
  { id: 'compare', label: 'Compare walls', description: 'The smaller of the two running maxima is the wall that limits the water.' },
  { id: 'move', label: 'Move pointer', description: 'Step the limiting side one bar inward.' },
  { id: 'update', label: 'Update max', description: 'Raise that side\'s running maximum with the bar just reached.' },
  { id: 'fill', label: 'Add water', description: 'Water above this bar equals its running maximum minus its height, never less than zero.' },
  { id: 'done', label: 'Complete', description: 'The pointers met, so the water found so far is the total.' },
]

// Input text: a JSON array of non-negative integers, for example [0,1,0,2,1,0,1,3].
// Official limits: 1 to 20000 bars, each from 0 to 100000.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Use a JSON array of bar heights, for example [0,1,0,2,1,0,1,3].')
  }
  if (!Array.isArray(values)) throw new Error('Use a JSON array of bar heights.')
  if (values.length < 1 || values.length > 20000) throw new Error('Use between 1 and 20000 bars.')
  if (values.some(value => !Number.isInteger(value) || value < 0 || value > 100000)) {
    throw new Error('Each bar height must be an integer from 0 to 100000.')
  }
  return values
}

export function buildTrace(height) {
  const n = height.length
  const frames = []
  const filled = new Array(n).fill(0)
  let left = 0
  let right = n - 1
  let leftMax = height[left]
  let rightMax = height[right]
  let water = 0

  const push = fields => {
    if (frames.length >= MAX_FRAMES) {
      throw new Error(`Visual trace limit: more than ${MAX_FRAMES} steps. Try fewer bars.`)
    }
    frames.push({
      side: null, activeIndex: null, why: '', compare: null, ...fields,
      left, right, leftMax, rightMax, water,
      filled: [...filled], height: [...height],
    })
  }

  push({ phase: 'init', activeLine: 2, why: 'Two pointers start at the ends, since water is limited by the walls on both sides.', message: `Left pointer at 0, right pointer at ${right}.` })
  push({ phase: 'init', activeLine: 3, why: 'The highest bar seen so far on each side is the wall that can hold water.', message: `Running maxima start at leftMax = ${leftMax}, rightMax = ${rightMax}.` })
  push({ phase: 'init', activeLine: 4, why: 'Nothing has been measured yet, so the total starts at zero.', message: 'No water counted yet.' })

  while (left < right) {
    push({
      phase: 'check', activeLine: 5, why: 'The loop continues only while the two pointers have not crossed.',
      compare: { left: { label: 'Left pointer', value: left }, right: { label: 'Right pointer', value: right }, op: '<', verdict: 'Not crossed, so keep measuring.' },
      message: `Pointers at ${left} and ${right} have not met.` })
    push({
      phase: 'compare', activeLine: 6, why: 'The lower running maximum is the wall that limits the water, so that side is the one to move.',
      compare: { left: { label: 'leftMax', value: leftMax }, right: { label: 'rightMax', value: rightMax }, op: leftMax < rightMax ? '<' : '>=', verdict: leftMax < rightMax ? 'Left is lower, so move left.' : 'Right is not higher, so move right.' },
      message: `leftMax ${leftMax} ${leftMax < rightMax ? '<' : '≥'} rightMax ${rightMax}.` })

    if (leftMax < rightMax) {
      left++
      push({ phase: 'move', side: 'left', activeIndex: left, activeLine: 7, why: 'The left wall is the lower one, so the pointer steps inward to look for a taller bar.', message: `Move the left pointer to ${left}.` })
      leftMax = Math.max(leftMax, height[left])
      push({ phase: 'update', side: 'left', activeIndex: left, activeLine: 8, why: 'The running left maximum must include the bar just reached before measuring water.', message: `leftMax becomes ${leftMax} (height ${height[left]}).` })
      const added = leftMax - height[left]
      water += added
      filled[left] = added
      push({ phase: 'fill', side: 'left', activeIndex: left, activeLine: 9, why: 'Water above this bar is the wall height minus the bar, and it is never negative.', message: `Water above index ${left}: ${added}. Total ${water}.` })
    } else {
      right--
      push({ phase: 'move', side: 'right', activeIndex: right, activeLine: 11, why: 'The right wall is the limiting one, so the pointer steps inward.', message: `Move the right pointer to ${right}.` })
      rightMax = Math.max(rightMax, height[right])
      push({ phase: 'update', side: 'right', activeIndex: right, activeLine: 12, why: 'The running right maximum must include the bar just reached before measuring water.', message: `rightMax becomes ${rightMax} (height ${height[right]}).` })
      const added = rightMax - height[right]
      water += added
      filled[right] = added
      push({ phase: 'fill', side: 'right', activeIndex: right, activeLine: 13, why: 'Water above this bar is the wall height minus the bar, and it is never negative.', message: `Water above index ${right}: ${added}. Total ${water}.` })
    }
  }

  push({
    phase: 'check', activeLine: 5, why: 'The pointers have met, so every bar has been measured and the loop stops.',
    compare: { left: { label: 'Left pointer', value: left }, right: { label: 'Right pointer', value: right }, op: '>=', verdict: 'Met, so the loop ends.' },
    message: `Pointers met at ${left}. The loop ends.` })
  push({ phase: 'done', activeLine: 14, why: 'The accumulated water is the total trapped between the bars.', message: `Total trapped water: ${water}.` })
  return { input: [...height], result: water, frames }
}

export const code = [
  'FUNCTION trap(height)',
  '  left ← 0, right ← n − 1',
  '  leftMax ← height[left], rightMax ← height[right]',
  '  water ← 0',
  '  WHILE left < right',
  '    IF leftMax < rightMax THEN',
  '      left ← left + 1',
  '      leftMax ← max(leftMax, height[left])',
  '      water ← water + (leftMax − height[left])',
  '    ELSE',
  '      right ← right − 1',
  '      rightMax ← max(rightMax, height[right])',
  '      water ← water + (rightMax − height[right])',
  '  RETURN water',
]

export const python = `def trap(height):
    left, right = 0, len(height) - 1
    left_max, right_max = height[left], height[right]
    water = 0
    while left < right:
        if left_max < right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]
    return water`

// Pseudocode line -> Python line (the two bodies line up one to one).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14 }
