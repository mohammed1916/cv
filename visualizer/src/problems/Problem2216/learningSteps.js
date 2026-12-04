// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  beautifulPairs: [2, 5, 2, 5],
  equalRun: [3, 3, 3, 4],
  allEqual: [5, 5, 5, 5, 5],
  singleValue: [4],
  trailingValue: [4, 0, 1],
  zeroMix: [0, 0, 5, 0, 5, 5],
}

// Implementation scenes draw their beats from the trace frames of one phase.
const PHASE_OF_SCENE = {
  'scan-values': 'scan',
  'parity-fix': 'parity',
  'return-result': 'done',
}

const PHASE_NOTE = {
  scan: 'A value opens a new pair when the kept list has even length. At odd length it is kept only when it differs from the last kept value.',
  parity: 'An odd kept list cannot be split into whole pairs, so its last value is removed.',
  done: 'The deleted count is the number of values that must go, and it is the answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of integers, with 1 to 14 values in this visualization. Each value is from 0 to 5, so equal neighbours are easy to see. The output is one number: how many values must be deleted.',
  'expected-answer': 'The answer is the deletion count for the current input, shown in the result. Deleting keeps the order of the remaining values. Every adjacent pair that remains must hold two different values.',
  'keep-rule': 'The kept array must have even length. Its pairs are positions 0 and 1, then 2 and 3, and so on. Each pair must hold two different values, and deleting never reorders the others.',
  'edge-already-beautiful': 'An array whose pairs already differ needs no deletion. In [2,5,2,5] the pairs are (2,5) and (2,5), and both are unequal. The answer is 0.',
  'edge-equal-run': 'Three equal values in a row cannot all find a different partner, so some must go. In [3,3,3,4] the second and third 3s are removed, leaving the pair (3,4). The answer is 2.',
  'edge-all-equal': 'When every value is equal, no pair can hold two different values. Only one value can stay, and an odd kept list drops it as well. In [5,5,5,5,5] all 5 values go, so the answer is 5.',
  'edge-single-value': 'One value cannot form a pair, so it must be deleted. The input [4] therefore needs one deletion. The answer is 1.',
  'edge-trailing-unmatched': 'A last value with no partner is removed, because the kept length must be even. In [4,0,1] the pair (4,0) forms and 1 has no partner. The answer is 1.',
  'edge-zero-values': 'Zero is an ordinary value, and only equality matters. In [0,0,5,0,5,5] the second 0 is removed, and the final 5 is removed to close the pairs. The answer is 2.',
  'edge-empty-rejected': 'An empty array is rejected by the input check, because the problem needs at least one value. The visualizer shows an input message instead of running the trace. No answer is produced for it.',
  'edge-length-cap': 'This visualization caps the input at 14 values, each from 0 to 5. The cap keeps every step readable on screen. The rule itself has no such limit.',
  'pair-opening': 'Think of the kept list as a row of pairs. When the kept length is even, the next value must open a new pair, so it is always kept. The pairing then restarts from an empty pair.',
  'discard-equal': 'When the kept length is odd, a pair is half built and waiting for a partner. An equal value would make a bad pair, so it is discarded and the search continues. A different value completes the pair.',
  'trailing-leftover': 'If the scan ends with an odd kept length, the final kept value has no partner. Removing it is the last deletion. That always leaves an even kept length.',
  'subsequence-search': 'One approach tries every subset of values and keeps the longest beautiful one. It is correct, but a list of n values has 2 to the power n subsets. It is useful as a check on small inputs, not as a method for long ones.',
  'pair-dp': 'A dynamic program can store the best result for each prefix and whether a pair is open. It is also correct and runs in linear time. It needs a table of states, where the scan needs only the kept list.',
  'greedy-keep': 'A single left-to-right scan can build the kept list directly. It keeps a value when a pair can open or when the value differs from the last kept one. One pass gives the same answer with no table.',
  'chosen-strategy': 'The chosen method is the greedy keep scan. It makes one pass, and each decision depends only on the last kept value and the parity of the kept length. Its work grows linearly with the number of values.',
  'parity-fallback': 'The kept list ends with an even length, so no final removal is needed. This step is skipped for the current input.',
}

// The current run's frames for one phase, as narrated beats. Falls back to a plain sentence when none exist.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      return frames.map(step => ({
        title: scene.title,
        narration: [step.message, PHASE_NOTE[phase]].join(' '),
        step,
      }))
    }
    return [{ title: scene.title, narration: TEXT['parity-fallback'] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// The answer for a small array, used by the scene bodies.
export function answerFor(nums) {
  return buildTrace({ nums }).result
}
