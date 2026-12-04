// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  single: [7],
  allEqual: [6, 6, 6, 6],
  shuffledRun: [9, 7, 8, 10, 11],
  duplicates: [3, 3, 4, 4, 5, 20],
  wideGap: [2, 20, 60, 80, 100],
  boundary: [2, 3, 4, 9, 10, 11],
}

// Expected answers for the edge examples, derived by hand: replacements needed for each.
export const edgeAnswers = {
  single: 0,
  allEqual: 3,
  shuffledRun: 0,
  duplicates: 3,
  wideGap: 4,
  boundary: 3,
}

// Distinct values, sorted: the only values that can stay in place.
export function distinctSorted(nums) {
  return [...new Set(nums)].sort((a, b) => a - b)
}

// Frame phase -> the reason this step exists. Each implementation beat reads its reason, then the trace message.
const PHASE_REASON = {
  start: 'Duplicates can never both stay, so the solution starts from one copy of each value in sorted order.',
  window: 'A window of width n - 1 can hold n consecutive integers. Every distinct value inside it stays, and every other position is replaced.',
  move: 'Moving the left end drops its value from the window, so the next window is checked from the following value.',
  done: 'The best window over all starts gives the fewest replacements.',
}

const TEXT = {
  'input-output': 'The input is an array of n integers, from 1 to 30 values here, each from 1 to 100. The output is the fewest entries to replace so the array becomes n distinct consecutive integers. The sample arrays are small so every step stays visible.',
  'expected-answer': 'For the current input, the answer is the number of replacements. It is the count of positions that are not kept by the best window. A kept position holds a distinct value that already fits the window.',
  'req-replace-entries': 'An operation replaces one entry with any integer. Keeping an entry means its value stays exactly as it is. Every entry you do not keep must be replaced once.',
  'req-consecutive-span': 'A continuous array has n distinct values whose largest and smallest differ by n - 1. That span is what the window must fit within, so the window width is fixed by the array length.',
  'edge-singleton': 'A single value is already continuous, because one distinct value spans a width of zero. Nothing is replaced, so the answer is 0 for this example.',
  'edge-all-equal': 'When every entry is equal, only one distinct value exists. Only one entry can stay, so the other n - 1 entries must be replaced, which is 3 for four equal values.',
  'edge-already-continuous': 'The values may arrive in any order, and the sorted values still fit in a window of width n - 1. Sorting first shows that the array is already continuous, so the answer is 0.',
  'edge-duplicates': 'Repeated values count once, so the duplicate 3 and the duplicate 4 must each be replaced. The window keeps 3, 4 and 5, and the rest are replaced, for an answer of 3.',
  'edge-wide-gap': 'When the values are spread far apart, a window of width n - 1 holds only one of them. Every other entry must be replaced, so the answer here is 4 for five entries.',
  'edge-window-ends': 'Both ends of a window count, so a value equal to the left end plus n - 1 still fits. In this example the window from 9 to 14 keeps 9, 10 and 11, giving an answer of 3.',
  'intuition-distinct': 'Duplicates waste positions, because one value can only occupy one slot of a run. Working with distinct values first means each kept value takes a different slot.',
  'intuition-window': 'Fix the left end of a window and extend it to the right while values still fit within width n - 1. The count inside the window is the number of entries that can stay.',
  'intuition-maximize': 'The goal is to keep as many entries as possible, so the answer is n minus the largest kept count. Every window gives one candidate count, and the best candidate wins.',
  'alt-try-every-start': 'Try every integer as the start of the run and count the distinct values inside it. It is correct, but it checks many starts that no value begins at.',
  'alt-start-at-minimum': 'Starting the run at the smallest value is tempting. It is too narrow, because the best run may begin at a larger value and keep more entries.',
  'alt-pairwise-scan': 'For each value as the left end, scan the whole array to count values inside the window. It is correct, but each window costs a full pass, so the total work grows with the square of n.',
  'chosen-window': 'Sort the distinct values and slide a two-pointer window of width n - 1. Each value enters and leaves the window once, so the sort is the dominant cost.',
}

// Implementation scene ids are the trace phase ids, so each scene draws exactly the frames of its phase.
const IMPLEMENTATION_SCENES = new Set(Object.keys(PHASE_REASON))

// One beat per trace frame for implementation scenes; otherwise one authored text beat.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return []
  if (IMPLEMENTATION_SCENES.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({
      title: scene.title,
      narration: `${PHASE_REASON[step.phase]} ${step.message}`,
      step,
    }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
