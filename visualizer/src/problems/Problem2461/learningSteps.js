// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Six authored inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: { nums: [9], k: 1 },
  wholeDistinct: { nums: [3, 1, 2], k: 3 },
  wholeRepeat: { nums: [4, 2, 4], k: 3 },
  singleWindowK1: { nums: [2, 8, 5], k: 1 },
  slidePastRepeat: { nums: [1, 1, 2, 3], k: 2 },
  laterWins: { nums: [5, 1, 5, 2, 3], k: 3 },
}

// Every window of length k, with its sum and how many distinct values it holds.
export function windowsOf(nums, k) {
  const windows = []
  for (let start = 0; start + k <= nums.length; start++) {
    const part = nums.slice(start, start + k)
    const distinct = new Set(part).size
    windows.push({ start, end: start + k - 1, sum: part.reduce((a, b) => a + b, 0), distinct, eligible: distinct === k })
  }
  return windows
}

// The answer: the largest sum among eligible windows, or 0 when no window is eligible.
export function answerOf(nums, k) {
  const eligible = windowsOf(nums, k).filter(w => w.eligible)
  return eligible.length ? Math.max(...eligible.map(w => w.sum)) : 0
}

const PHASE_FOR_SCENE = { 'slide-window': 'slide', 'return-best': 'done' }

const TEXT = {
  'input-output': 'The input is an array of integers and a length k. The answer is the largest sum of a length-k window whose values are all different, or 0 when no such window exists.',
  'expected-answer': 'The answer depends only on the windows of exactly length k. Every other subarray is ignored by the rule.',
  'window-rule': 'A window of length k counts only when it holds k distinct values, which means it has no repeats. Among counting windows, keep the largest sum.',
  'slide-one-window': 'Moving the window one step to the right adds one new value and drops one old value. Only those two changes affect the window’s contents.',
  'count-repeats': 'A count per value tells us at a glance whether a value already sits in the window. A count above one means a repeat is present.',
  'distinct-equals-k': 'The number of distinct values in the window is compared with k. Equality means the window has no repeats and is eligible.',
  'brute-force-scan': 'Checking each window from scratch is simple and correct. Each check reads k values, so the total work grows with the array length times k.',
  'shrink-until-distinct': 'Another approach moves the left end forward until the window is distinct again. It is correct but needs extra bookkeeping for each shrink step.',
  'counted-window': 'Keeping counts while the window slides gives an exact repeat check in constant time per value. This is the approach the visualizer follows.',
  'chosen-strategy': 'Slide a window of length k, keep counts of its values, and record the sum whenever the window is eligible. Each value enters and leaves the window once.',
}

const EDGE = {
  'edge-single-element': 'With one value and k equal to one, the only window is that value. It has one distinct value, so its sum is the answer.',
  'edge-k-equals-length': 'When k equals the array length, there is exactly one window: the whole array. If its values are distinct, its sum is the answer.',
  'edge-k-equals-length-repeat': 'When k equals the length and the whole array repeats a value, the only window is not eligible. The answer is 0.',
  'edge-length-one-window': 'With k equal to one, every window is a single value and always has one distinct value. The answer is the largest value.',
  'edge-no-valid-window': 'If every window of length k repeats a value, no window is eligible and the answer is 0. The function still returns a number, not an error.',
  'edge-repeat-left-of-window': 'The first window repeats a value, so it is skipped. Sliding past the repeat leaves a distinct window whose sum is the answer.',
  'edge-later-window-wins': 'The first window repeats, but a later window is distinct and has a larger sum. The best answer is kept from the later window.',
  'edge-repeat-outside-window': 'The repeated value sits in a window that is not eligible. Only the distinct windows are compared, so the repeat does not block the best one.',
}

function narrate(id, step) {
  if (id === 'slide-window') return `The right end moves to position ${step.r}. ${step.message} The window now has sum ${step.sum} and ${step.distinct} distinct value(s).`
  return `The loop has finished, so the best eligible sum is now final. ${step.message}`
}

// One beat per trace frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrate(scene.id, step), step }))
    return [{ title: scene.title, narration: `No frame runs in this phase for this input. ${scene.title}.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
