// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  singleton: [7],
  multipleBalances: [-2, 5, -3, 0, 0],
  noBalance: [1, 2, 4],
  allZeros: [0, 0, 0],
  lastIndex: [1, -1, 0],
  negatives: [-2, 0, 0, -2],
}

// Explicit-sum reference used only to explain examples: every balanced index, found by slicing both sides.
export function balancedIndices(nums) {
  const found = []
  for (let i = 0; i < nums.length; i++) {
    const left = nums.slice(0, i).reduce((a, b) => a + b, 0)
    const right = nums.slice(i + 1).reduce((a, b) => a + b, 0)
    if (left === right) found.push(i)
  }
  return found
}

// The answer the problem asks for: the leftmost balanced index, or -1.
export function leftmostBalance(nums) {
  const all = balancedIndices(nums)
  return all.length ? all[0] : -1
}

const PHASES = ['start', 'check', 'advance', 'done']

// One sentence per phase that says what the operation is for, before the frame's own message.
const LEAD = {
  start: 'The whole array is summed once, so every later right side can be found by subtraction.',
  check: 'At this index the left sum is compared with the right sum, which is total minus left minus the current value.',
  advance: 'The current value moves to the left side, so the running left sum grows by it.',
  done: 'The answer is the first index that passed the comparison, or -1 when none did.',
}

const EDGE = {
  'edge-singleton': () => `A single value has no elements on either side, so both sums are 0. The answer for [7] is ${leftmostBalance(edgeExamples.singleton)}.`,
  'edge-multiple-balances': () => `In [-2,5,-3,0,0], indices 3 and 4 both balance. The rule takes the leftmost one, so the answer is ${leftmostBalance(edgeExamples.multipleBalances)}.`,
  'edge-no-balance': () => `In [1,2,4], no index has equal sides. The scan finishes without a match, so the answer is ${leftmostBalance(edgeExamples.noBalance)}.`,
  'edge-all-zeros': () => `Every side of [0,0,0] sums to 0. The first index already balances, so the answer is ${leftmostBalance(edgeExamples.allZeros)}.`,
  'edge-last-index': () => `In [1,-1,0], the last index balances because the left sum is 0 and the right side is empty. The answer is ${leftmostBalance(edgeExamples.lastIndex)}.`,
  'edge-negatives': () => `Negative values lower the running sum but follow the same rule. In [-2,0,0,-2], the answer is ${leftmostBalance(edgeExamples.negatives)}.`,
  'edge-empty-input': () => 'The problem needs at least one value. The visualizer rejects an empty array before any step runs.',
  'edge-value-limits': () => 'Each value must be a whole number from -1000 to 1000, and the array may hold 1 to 100 values. Anything else is rejected before the trace starts.',
}

const TEXT = {
  'input-output': () => 'The input is an array of whole numbers. The output is the leftmost index whose left sum equals its right sum, or -1 if there is none.',
  'expected-answer': () => 'The answer is a single index, or -1. Only the first balanced index is reported, even when several balance.',
  'two-sides': () => 'For each index, the left side is every value before it and the right side is every value after it. The index balances when those two sums are equal.',
  'total-gives-right': () => 'The right side does not need its own loop. Subtract the left sum and the current value from the total, and what remains is the right sum.',
  'running-left': () => 'Scanning from the left, the left sum changes by exactly one value per step. A single running number is enough to track it.',
  'recompute-sides': () => 'Summing both sides from scratch at every index is correct and easy to check. It repeats work, so the cost grows with the square of the length.',
  'prefix-table': () => 'Storing every prefix sum in a table gives each left sum in one lookup. The table costs extra memory that the running sum avoids.',
  'suffix-table': () => 'A suffix table gives each right sum directly. It is also correct, but like the prefix table it spends memory on values one running number can carry.',
  'chosen-strategy': () => 'Compute the total once, then scan left to right with one running left sum. Each index costs constant work, and the first match is returned.',
}

// Implementation beats come from the trace frames of the matching phase.
function stepBeat(scene, frame) {
  const lead = LEAD[frame.phase] ?? ''
  return { title: scene.title, narration: `${lead} ${frame.message}`.trim(), step: frame }
}

export function getLearningSteps({ scene, run }) {
  if (PHASES.includes(scene.id)) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (frames.length) return frames.map(frame => stepBeat(scene, frame))
    return [{ title: scene.title, narration: `${LEAD[scene.id]} This input does not reach this step.` }]
  }
  const text = EDGE[scene.id] ?? TEXT[scene.id]
  return [{ title: scene.title, narration: text ? text() : scene.title }]
}
