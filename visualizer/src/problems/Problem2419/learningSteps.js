// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [3],
  unique: [6, 2, 3, 1],
  run: [5, 5, 5],
  atEnd: [3, 1, 6, 6],
  split: [7, 1, 7, 7, 2, 7],
  breaks: [4, 4, 2, 4, 4, 4],
}

// Split an array into maximal runs of its largest value. The answer is the longest run's length.
export function longestTopRun(nums) {
  const top = Math.max(...nums)
  const runs = []
  let start = -1
  nums.forEach((x, i) => {
    if (x === top) {
      if (start < 0) start = i
    } else if (start >= 0) {
      runs.push({ start, length: i - start })
      start = -1
    }
  })
  if (start >= 0) runs.push({ start, length: nums.length - start })
  return { top, runs, answer: Math.max(0, ...runs.map(run => run.length)) }
}

const PHASE_OF_SCENE = {
  'trace-setup': 'setup',
  'trace-extend': 'extend',
  'trace-break': 'break',
  'trace-done': 'done',
}

const REASON = {
  setup: 'The largest AND of any subarray is the largest value, so the top value is found before any scan. Nothing has been counted yet.',
  extend: 'A value equal to the top keeps the AND at the top, so it extends the open run. The run length is the count of top values in a row.',
  break: 'A smaller value lowers the AND of any subarray that contains it, so the open run must end. The best length seen so far is kept.',
  done: 'Every value has been scanned, so the longest run is known. Its length is the answer.',
}

const NONE = {
  break: 'Every value in this input equals the top value, so no run is ever ended. This step does not run.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with nums, an array of 1 to 12 integers from 1 to 7. The output is the length of the longest contiguous subarray whose bitwise AND is as large as possible.',
  'expected-answer': 'The answer is a length, not the AND value. The AND value is always the largest element, so only the run length needs to be found.',
  'max-rule': 'The AND of a subarray can never be larger than its smallest value. A single top value already has an AND equal to the largest value, so that is the best possible AND. A subarray reaches it only when every element equals the top value.',
  'and-only-drops': 'Adding a value to a subarray can only clear bits, so its AND can stay the same or drop. Extending a subarray therefore never raises the AND.',
  'run-keeps-top': 'A run of top values keeps the AND at the top, because each extra copy of the top value leaves the bits unchanged. The length of that run is the score.',
  'smaller-excluded': 'One smaller value inside a subarray lowers its AND below the top. Such a subarray can be ignored when looking for the longest one.',
  'all-subarrays': 'Trying every subarray and computing its AND works, and it takes about n squared steps for n values. Most subarrays cannot reach the top AND, so much of that work is wasted.',
  'window-no-undo': 'A sliding window would need to remove a value from its AND, but removing one value cannot undo the bits it cleared. Recomputing the AND for each window gives no real saving.',
  'top-then-scan': 'Find the top value first, then scan once for its longest run. This gives the same answer in linear time.',
  'chosen-run-scan': 'Use the top value and one scan that tracks the current run. Each value is read once after the maximum is known, so the work is linear.',
}

const EDGE = {
  'edge-single-value': 'A one-element array has one subarray, and its AND is the element itself. That element is the top value, so the answer is 1.',
  'edge-unique-top': 'The largest value appears once, so its run has length 1. Every neighbor is smaller, so none of them can join it, and the answer is 1.',
  'edge-top-at-start': 'The top value sits at the very start, so its run begins at index 0. The smaller value after it closes that run, and the answer is 1.',
  'edge-all-equal': 'Every value equals the top value, so the whole array is one run. The AND of the full array is still the top value, and the answer is the full length.',
  'edge-run-at-end': 'The last two values form a run of the top value at the end of the array. The scan must still record that run after the loop, because no smaller value follows to close it.',
  'edge-tied-runs': 'Runs of the top value can have the same length, and only the longest one counts. Here the longest run has length 2, so ties do not add together.',
  'edge-smaller-breaks': 'Each smaller value ends whatever run is open. The run before it and the run after it are judged separately, not joined.',
  'edge-separated-tops': 'Equal top values separated by a smaller value do not form one run. The longer of the two separate runs is the answer.',
}

// Map each edge-case scene to the authored example that shows it.
export const EDGE_EXAMPLE = {
  'edge-single-value': 'single',
  'edge-unique-top': 'unique',
  'edge-top-at-start': 'unique',
  'edge-all-equal': 'run',
  'edge-run-at-end': 'atEnd',
  'edge-tied-runs': 'split',
  'edge-smaller-breaks': 'breaks',
  'edge-separated-tops': 'breaks',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${REASON[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: NONE[phase] ?? REASON[phase] }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id] }]
  if (scene.id === 'expected-answer' && run) return [{ title: scene.title, narration: `For the current input, the answer is ${run.result}. ${TEXT[scene.id]}` }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
