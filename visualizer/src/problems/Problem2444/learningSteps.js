// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: { nums: [4], minK: 4, maxK: 4 },
  equalBounds: { nums: [6, 6, 2, 6], minK: 6, maxK: 6 },
  missingMax: { nums: [1, 3, 2, 3], minK: 1, maxK: 5 },
  missingMin: { nums: [9, 9, 9], minK: 2, maxK: 5 },
  blockers: { nums: [2, 4, 1, 3, 9, 2, 4], minK: 2, maxK: 4 },
  reversed: { nums: [7, 3, 5, 3, 7, 3], minK: 3, maxK: 7 },
}

// Each edge case: which authored example shows it, and the authored explanation (two sentences).
const EDGE = {
  'edge-single-element': ['single', 'A single value is both the minimum and the maximum of its only subarray. When it equals both bounds, that one subarray counts.'],
  'edge-equal-bounds': ['equalBounds', 'When minK and maxK are equal, a counted subarray may hold only that value. The 2 is outside the range, so it splits the array and blocks every window that crosses it.'],
  'edge-missing-max': ['missingMax', 'A counted subarray must contain a maxK. No 5 appears anywhere in this array, so no subarray can qualify.'],
  'edge-missing-min': ['missingMin', 'A counted subarray must contain a minK. No 2 appears here, so the bound cannot be met.'],
  'edge-out-of-range-blocks': ['blockers', 'A value below minK or above maxK blocks every subarray that contains it. The 1 and the 9 cut this array into pieces, so only windows that avoid them can count.'],
  'edge-bounds-either-order': ['reversed', 'The two bounds may appear in either order. The 7 comes after the 3 here, and any window holding both values still counts.'],
  'edge-all-out-of-range': ['missingMin', 'When every value lies outside the range, no subarray is valid. The count stays at zero.'],
  'edge-counts-accumulate': ['blockers', 'Each end index adds its own valid starts to a running total. The answer is the sum over all end indexes.'],
}

const TEXT = {
  'input-output': 'The input is an object with nums, minK and maxK. The output is how many contiguous subarrays of nums have a minimum equal to minK and a maximum equal to maxK.',
  'bounds-rule': 'A subarray is counted only when its smallest value is minK and its largest value is maxK. Both conditions must hold together. Every value inside must therefore lie between minK and maxK.',
  'barrier-position': 'A value outside [minK, maxK] can never sit inside a counted subarray. Each such value acts as a barrier, and valid starts must come after the latest barrier. Remembering only that latest position is enough.',
  'bound-positions': 'A counted subarray must contain a minK and a maxK. For each end index, the latest position of each bound matters. The earlier of those two positions limits how far left a valid start can reach.',
  'count-per-end': 'For one end index, the valid starts form a single block. The block begins just after the barrier and ends at the earlier bound position. Its size is the number of counted subarrays that end here.',
  'pairs-brute-force': 'One approach checks every pair of start and end indexes and finds each subarray minimum and maximum. This is correct but needs about n squared subarrays, each scanned again. It is a useful baseline to compare against.',
  'sliding-window-shrink': 'A sliding window can keep only values inside the range and count windows that hold both bounds. Tracking which bounds are inside the window is fiddly and needs extra bookkeeping. The last-seen approach avoids that by storing three positions.',
  'last-seen-positions': 'Store three positions: the last barrier, the last minK, and the last maxK. Each end index then adds one arithmetic count in constant time. This is the approach this visualizer uses.',
  'chosen-strategy': 'The chosen strategy is the last-seen positions method. It reads each value once, keeps three integers, and adds one count per end index. The total work grows linearly with the length of nums.',
}

// Implementation scenes draw from one trace phase each.
const FRAME_PHASE = { 'implement-count': 'count', 'implement-skip': 'skip', 'implement-return': 'done' }

const PHASE_WHY = {
  count: 'The valid starts for this end lie after the latest barrier and at or before the earlier bound position.',
  skip: 'Here the earlier bound position is not after the latest barrier, or one bound has not appeared yet, so no valid start exists.',
  done: 'Every end index has been processed, so the running total is the answer.',
}

const EMPTY_PHASE = {
  count: 'No end index in this input adds a count, so this step does not run.',
  skip: 'Every end index in this input adds at least one count, so no skip step runs.',
  done: 'The final step always returns the running total.',
}

function frameBeats(frames, phase, title) {
  const steps = frames.filter(frame => phase === undefined || frame.phase === phase)
  if (!steps.length) return [{ title, narration: EMPTY_PHASE[phase] ?? title }]
  return steps.map(step => ({ title, narration: `${PHASE_WHY[step.phase] ?? ''} ${step.message}`.trim(), step }))
}

// One or more narrated beats for a scene. Text scenes give one beat; implementation and walkthrough scenes give one beat per frame.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    return frameBeats(run.frames, phase, scene.title)
  }
  if (scene.id === 'walkthrough') {
    if (!run) return []
    return frameBeats(run.frames, undefined, scene.title)
  }
  if (scene.id === 'expected-answer') {
    const answer = run ? `For the current input, the answer is ${run.result}.` : 'The answer is computed from the current input.'
    return [{ title: scene.title, narration: `${answer} It is the sum of the valid starts counted at every end index.` }]
  }
  if (EDGE[scene.id]) {
    const [key, text] = EDGE[scene.id]
    const result = buildTrace(edgeExamples[key]).result
    return [{ title: scene.title, narration: `${text} Result for this example: ${result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
