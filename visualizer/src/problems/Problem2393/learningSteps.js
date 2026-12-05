// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  rising: [2, 4, 6, 8],
  plateau: [4, 4, 5, 5, 6],
  allEqual: [3, 3, 3],
  descending: [9, 7, 5, 3],
  zigzag: [3, 1, 4, 1, 5],
}

// Expected totals for the examples above, checked by the node tests.
export const edgeAnswers = {
  single: 1,
  rising: 10,
  plateau: 7,
  allEqual: 3,
  descending: 4,
  zigzag: 7,
}

// Trace phases that feed each implementation scene (see storyGuide.json).
const PHASE_BY_SCENE = {
  'extend-run': 'grow',
  'restart-run': 'restart',
  'return-total': 'done',
}

const TEXT = {
  'input-output': 'The input is an object with an array nums. The output is one number: how many contiguous subarrays of nums are strictly increasing. A single element counts as a subarray.',
  'expected-answer': 'Each subarray is counted once, by its own contents. The answer is the total over all of them, so a longer increasing stretch contributes many subarrays.',
  'rule-strictly-greater': 'A subarray is counted only when every value is strictly greater than the value before it. Equal values break the rise. A value smaller than its neighbour breaks it too.',
  'suffix-count': 'Take an increasing run that ends at the current position. Each of its suffixes is also increasing, so a run of length L ends with L counted subarrays. Adding the run length gives the number ending here.',
  'run-resets': 'When a value is not larger than the one before it, no subarray can cross that boundary. The run starts again at length one. Only the single value itself is counted for it.',
  'running-total': 'Each position adds the number of subarrays that end there to a running total. The total after the last position is the answer. Nothing is counted twice, because each subarray has exactly one right end.',
  'brute-force-subarrays': 'One approach tests every start and end pair, then checks each subarray for strict increase. It is correct because it looks at every candidate. The work grows quickly with the length of nums.',
  'start-and-extend': 'Another approach fixes a start and extends rightward while the rise continues. It counts each stop as it goes. The inner walk can repeat the same comparisons, so the work can still grow with the square of the length.',
  'run-ending-here': 'The third approach keeps only the length of the run that ends at the current index. Each index is handled in one step. This avoids re-checking the same comparisons.',
  'chosen-strategy': 'Track the run length as the array is scanned once, and add it to the total at each index. Each value is compared with its left neighbour one time. The extra memory is a few integers.',
  'edge-single-element': 'A single value is a strictly increasing subarray by itself. With one element, the answer is one. The run starts at length one and adds one to the total.',
  'edge-fully-increasing': 'When every value is larger than the one before it, the whole array is one run. Every subarray is strictly increasing, so the count is the total number of subarrays.',
  'edge-long-run': 'A longer run contributes more subarrays at each position it reaches. The run length grows by one each step, so the running total grows faster and faster. The final total is the sum of the run lengths.',
  'edge-equal-neighbours': 'Equal neighbours do not form a rise. The run breaks at the second equal value and restarts at length one. Both values still count as singletons.',
  'edge-all-equal': 'With every value the same, no two neighbours form a rise. Each position is a run of length one. The answer is the number of elements, and nothing longer is counted.',
  'edge-descending': 'A descending array has no rise at all. Every comparison restarts the run at one. Only the single-element subarrays are counted.',
  'edge-drop-then-rise': 'A drop restarts the run, but a later rise starts counting again. The run only restarts from the drop, so values before the drop are not lost from the total already added.',
  'edge-alternating': 'In an up-and-down array, the run keeps restarting and growing. Each rise adds a short run, and each fall resets it. The total is the sum of these short runs.',
}

// Trace beats: the narration describes the array position, then the frame's own message.
function narrate(step, nums) {
  const value = nums[step.r]
  if (step.phase === 'done') return `${step.message} Every subarray was counted once, at its right end. The function returns ${step.count}.`
  if (step.r === 0) return `Look at position 0, value ${value}. The first value starts the first run of length one. ${step.message} The running total is ${step.count}.`
  return `Look at position ${step.r}, value ${value}, and compare it with ${nums[step.r - 1]}. ${step.message} The running total is now ${step.count}.`
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const nums = run.input.nums
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrate(step, nums), step }))
    return [{ title: scene.title, narration: `This scene has no ${phase} step for the current input, so it is skipped. The next scene continues the same trace.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
