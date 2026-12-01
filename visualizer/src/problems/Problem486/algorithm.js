// Interval game: the player to move takes either end of nums[i..j].
// gain(i, j) = best (mover's score - opponent's score) on nums[i..j] under optimal play.
// Player 1 can win when gain(0, n - 1) >= 0 (a tie counts as a win for Player 1).

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty memo table keyed by the remaining interval [i, j].' },
  { id: 'call', label: 'Enter interval', description: 'gain(i, j): the player to move chooses between the two ends.' },
  { id: 'base', label: 'Single number', description: 'One number is left, so the mover takes it.' },
  { id: 'hit', label: 'Memo hit', description: 'This interval was solved before, so its stored gain is reused.' },
  { id: 'option', label: 'Compare ends', description: 'Each end scores its number, then the opponent plays optimally on what remains.' },
  { id: 'store', label: 'Store best', description: 'Keep the larger of the two options for this interval.' },
  { id: 'done', label: 'Decide winner', description: 'Player 1 wins when the gain for the whole array is 0 or more.' },
]

// Official constraints: 1 <= nums.length <= 20 and 0 <= nums[i] <= 10^7.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of integers, for example [8,3,15].')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1 || nums.length > 20) throw new Error('nums must have between 1 and 20 numbers.')
  if (!nums.every(value => Number.isInteger(value) && value >= 0 && value <= 10000000)) {
    throw new Error('Each number must be an integer from 0 to 10^7.')
  }
  return nums
}

export function buildTrace(nums) {
  const n = nums.length
  const frames = []
  const memo = new Map()
  const stack = []

  const push = fields => frames.push({
    i: null, j: null, takeLeft: null, takeRight: null, value: null, winner: null, done: false,
    ...fields,
    stack: stack.map(entry => ({ ...entry })),
    memo: [...memo].map(([key, value]) => {
      const [i, j] = key.split(',').map(Number)
      return { i, j, value }
    }),
  })

  function gain(i, j) {
    stack.push({ i, j })
    push({ phase: 'call', activeLine: 4, i, j,
      why: `The mover on nums[${i}..${j}] can take either end, so gain(${i}, ${j}) needs the answers for the two smaller rows first.`,
      message: `gain(${i}, ${j}): the mover picks nums[${i}] = ${nums[i]} or nums[${j}] = ${nums[j]}.` })

    if (i === j) {
      push({ phase: 'base', activeLine: 5, i, j, value: nums[i],
        why: `Only nums[${i}] is left, so the stop condition holds and this branch ends. The mover takes ${nums[i]}, and the recursion backtracks from here.`,
        message: `One number (${nums[i]}) is left, so the mover takes it: gain = ${nums[i]}.` })
      stack.pop()
      return nums[i]
    }

    const key = `${i},${j}`
    if (memo.has(key)) {
      const cached = memo.get(key)
      push({ phase: 'hit', activeLine: 6, i, j, value: cached,
        why: `The memo already has (${i}, ${j}) from an earlier branch. Reusing ${cached} stops this recursion early, so no smaller rows are solved again.`,
        message: `(${i}, ${j}) is already in the memo: gain = ${cached}.` })
      stack.pop()
      return cached
    }

    const leftRest = gain(i + 1, j)
    const takeLeft = nums[i] - leftRest
    push({ phase: 'option', activeLine: 7, i, j, takeLeft,
      why: `Taking the left end scores ${nums[i]}, but the opponent then moves first on the rest, so their gain ${leftRest} is subtracted.`,
      message: `Take left ${nums[i]}: ${nums[i]} - gain(${i + 1}, ${j}) = ${nums[i]} - ${leftRest} = ${takeLeft}.` })

    const rightRest = gain(i, j - 1)
    const takeRight = nums[j] - rightRest
    push({ phase: 'option', activeLine: 8, i, j, takeLeft, takeRight,
      why: `Now the right end. Taking ${nums[j]} scores that value, and the opponent's gain ${rightRest} on the rest is subtracted the same way.`,
      message: `Take right ${nums[j]}: ${nums[j]} - gain(${i}, ${j - 1}) = ${nums[j]} - ${rightRest} = ${takeRight}.` })

    const best = Math.max(takeLeft, takeRight)
    memo.set(key, best)
    push({ phase: 'store', activeLine: 9, i, j, takeLeft, takeRight, value: best,
      why: `The mover keeps the better end, so the two options are compared and the larger one is stored for (${i}, ${j}).`,
      compare: { left: { label: 'Take left', value: takeLeft }, right: { label: 'Take right', value: takeRight }, op: takeLeft >= takeRight ? '>=' : '<', verdict: takeLeft >= takeRight ? 'Left is at least as good, so it is stored.' : 'Right is better, so it is stored.' },
      message: `Store gain(${i}, ${j}) = max(${takeLeft}, ${takeRight}) = ${best}.` })
    push({ phase: 'store', activeLine: 10, i, j, takeLeft, takeRight, value: best,
      why: `The recursion backtracks: ${best} returns to the caller, which uses it as the opponent's gain one level up.`,
      message: `Return ${best} for (${i}, ${j}).` })
    stack.pop()
    return best
  }

  push({ phase: 'init', activeLine: 3, i: 0, j: n - 1,
    why: 'We take one end of the row, solve the smaller row the same way, and repeat until a single number is left. Here the memo is empty and the whole row is still open.',
    message: `Start with ${n} numbers and an empty memo table.` })
  const total = gain(0, n - 1)
  const winner = total >= 0
  push({ phase: 'done', activeLine: 11, i: 0, j: n - 1, value: total, winner, done: true,
    why: `The loop stops here: the recursion has returned to the full row, so no interval is left. The total gain decides the winner.`,
    compare: { left: { label: 'Gain', value: total }, right: { label: 'Needed', value: 0 }, op: '>=', verdict: winner ? 'Player 1 keeps at least a tie.' : 'Player 1 falls behind.' },
    message: `gain(0, ${n - 1}) = ${total}, so Player 1 ${winner ? 'wins (or ties)' : 'loses'}.` })

  return { input: nums, result: winner, frames }
}

export const code = [
  'FUNCTION predictTheWinner(nums)',
  '  n ← length(nums)',
  '  memo ← empty table keyed by interval (i, j)',
  '  FUNCTION gain(i, j)  // best (mover − opponent) score on nums[i..j]',
  '    IF i = j THEN RETURN nums[i]',
  '    IF (i, j) IS IN memo THEN RETURN memo[(i, j)]',
  '    takeLeft ← nums[i] − gain(i + 1, j)',
  '    takeRight ← nums[j] − gain(i, j − 1)',
  '    memo[(i, j)] ← max(takeLeft, takeRight)',
  '    RETURN memo[(i, j)]',
  '  RETURN gain(0, n − 1) ≥ 0',
]

export const python = `def predict_the_winner(nums):
    n = len(nums)
    memo = {}
    def gain(i, j):
        if i == j:
            return nums[i]
        if (i, j) in memo:
            return memo[(i, j)]
        take_left = nums[i] - gain(i + 1, j)
        take_right = nums[j] - gain(i, j - 1)
        memo[(i, j)] = max(take_left, take_right)
        return memo[(i, j)]
    return gain(0, n - 1) >= 0`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13 }
