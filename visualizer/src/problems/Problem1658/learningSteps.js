// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
// Every example below is authored for this site; none is copied from a problem statement.

export const edgeExamples = {
  singleValue: { nums: [7], x: 7 },
  removeAll: { nums: [1, 2, 3, 4, 5], x: 15 },
  exceedsTotal: { nums: [9, 2, 3], x: 30 },
  noBlock: { nums: [2, 6, 2, 6], x: 5 },
}

// One plain sentence per phase, spoken before the frame's own message.
const PHASE_SENTENCE = {
  start: 'Start by measuring the whole array, because the removed ends and the kept middle always add up to the total.',
  window: 'Grow the kept middle by one value on its right edge and add that value to the block sum.',
  shrink: 'The block is now heavier than the target, so drop values from its left edge until the sum fits.',
  record: 'The block sum matches the target, so this block is a valid keep and may be the longest one so far.',
  done: 'Everything outside the longest kept block must be removed, so that count is the answer.',
}

const TEXT = {
  'input-output': 'The input is an array of positive integers nums and a target x. Each move removes the leftmost or the rightmost value, and the answer is the fewest moves whose removed sum is exactly x, or -1 if none exists.',
  'req-ends-only': 'Only the two ends can be removed, so the values left behind always form one contiguous middle block. A value in the middle cannot be taken out on its own.',
  'req-positive': 'Every value is at least 1, so growing the block always raises its sum and dropping a value always lowers it. That steady change is what lets one pass with two pointers work.',
  'req-fewest': 'Fewer removals means a longer kept middle. The task therefore becomes: find the longest middle block whose sum is the target.',
  'edge-single-value': 'With one value there are only two choices: remove it or keep it. If that value equals x, one removal is enough and the answer is 1.',
  'edge-remove-all': 'If x equals the total, the kept middle must sum to 0, so the best block is empty. Every value is removed, and the answer is the array length.',
  'edge-exceeds-total': 'If x is larger than the total, even removing every value cannot reach x. The solver returns -1 before it scans anything.',
  'edge-no-block': 'Sometimes x is below the total, yet no end removal reaches it. No contiguous block has the target sum in that case, so the answer is -1.',
  'intuition-complement': 'Removing a prefix and a suffix leaves exactly one middle block. Choosing which values to remove is the same as choosing which block to keep.',
  'intuition-positive': 'Because values are positive, a block only gets heavier as its right edge moves right. So each left edge can match at most one right edge.',
  'intuition-longest': 'Keeping a longer middle means removing fewer values. Among the blocks that sum to the target, the longest one gives the answer.',
  'alt-brute-force': 'Try every count of values removed from the left and every count from the right, then check each sum. There are O(n^2) pairs, and each sum can be read from prefix sums.',
  'alt-prefix-map': 'Store the suffix sums in a map, then for each left prefix look up the suffix that completes x. This is O(n) time, but it needs O(n) extra space for the map.',
  'alt-sliding-window': 'Keep one block with two pointers and move both edges only forward. This is O(n) time and O(1) extra space, and it is the approach the solver uses.',
  'select-window': 'The sliding window wins: it is linear, uses almost no extra memory, and relies on positivity to shrink the block correctly. The implementation stages build exactly this loop.',
}

const FRAME_SCENES = {
  'impl-start': 'start',
  'impl-window': 'window',
  'impl-shrink': 'shrink',
  'impl-record': 'record',
  'impl-done': 'done',
}

const sum = nums => nums.reduce((a, b) => a + b, 0)

function requirementText(scene, run) {
  const { nums, x } = run.input
  const total = sum(nums)
  if (scene.id === 'req-middle-sum') {
    const target = total - x
    return target < 0
      ? `For this input the total is ${total} and x is ${x}, so the kept middle would need a negative sum. That is impossible.`
      : `For this input the total is ${total}, so the kept middle must sum to ${target}. Whatever is outside it must add up to x.`
  }
  if (scene.id === 'expected-order') {
    return run.result === -1
      ? 'The answer counts removed values, not their sum. For this input no set of end removals sums to x, so the answer is -1.'
      : `The answer counts removed values, not their sum. For this input the answer is ${run.result}: remove that many values from the ends.`
  }
  return TEXT[scene.id] ?? scene.title
}

// Frame-driven beats: the phase sentence, then the frame's own message (always 2 to 3 sentences in total).
function frameBeats(run, phase) {
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(step => ({ title: phase, narration: `${PHASE_SENTENCE[phase]} ${step.message}`, step }))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'walkthrough') {
    return run.frames.map(step => ({ title: step.phase, narration: `${PHASE_SENTENCE[step.phase]} ${step.message}`, step }))
  }
  if (FRAME_SCENES[scene.id]) {
    const phase = FRAME_SCENES[scene.id]
    const beats = frameBeats(run, phase)
    if (beats.length) return beats
    return [{ title: scene.title, narration: `This input never reaches the ${phase} phase. The solver skips it, so the walkthrough only shows the phases that run.` }]
  }
  return [{ title: scene.title, narration: requirementText(scene, run) }]
}
