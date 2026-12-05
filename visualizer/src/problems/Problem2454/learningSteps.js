// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [4],
  equal: [5, 5, 5],
  decreasing: [9, 6, 4, 2],
  pair: [2, 5],
  repeatedGreater: [4, 6, 6, 8],
  betweenSmaller: [3, 1, 5, 2, 7],
}

// Answers for any input, computed with the same trace the visualizer runs.
export function answersFor(nums) {
  return buildTrace({ nums }).result
}

const TEXT = {
  'input-output': 'The input is an object with an nums array of 1 to 12 integers, each from 0 to 9. The output has one answer per index, in the same order.',
  'expected-answer': 'For each index, the answer is the second value strictly greater than it to its right, or -1 when there is no such value. The result always has the same length as the input.',
  'rule-second-greater': 'Count only the values strictly greater than the current element, moving right. The second such value is the answer. A value equal to the current element never counts.',
  'edge-equal-values': 'Equal values are not strictly greater, so repeated copies of a value never answer each other. Every index here has no greater value to its right.',
  'edge-decreasing': 'In a strictly decreasing array, nothing to the right is greater than any element. Every answer is -1, even though the values are all distinct.',
  'edge-single-value': 'A single element has nothing to its right at all. Its only answer is -1, and the scan has no step that could resolve it.',
  'edge-two-increasing': 'In an increasing pair, the first element has exactly one greater value to its right, not two. Its answer stays -1 because the second greater value never appears.',
  'edge-one-greater': 'A value with exactly one greater value to its right still has no second greater value. Only the second greater value to its right, not the first, can be the answer.',
  'edge-repeated-greater': 'A repeated greater value counts as its own occurrence. Here the 6 at position 1 is the first greater value and the 6 at position 2 is the second, so the answer for 4 is 6.',
  'edge-smaller-between': 'Values smaller than the current element between it and a greater value are skipped and never counted. For the 1, the 5 is the first greater value and the 2 is the second, because 2 is greater than 1.',
  'edge-largest-value': 'The largest possible value, 9, has nothing greater anywhere, so its answer is -1 whatever follows it. Even the smaller values behind it cannot change that.',
  'intuition-waiting': 'Each index waits in two stages. Until a greater value arrives, it waits for its first greater value; after that, it waits for its second.',
  'intuition-two-stacks': 'Two stacks hold the two stages. The first stack keeps indices still awaiting a first greater value, and the second keeps indices that already have one.',
  'intuition-promotion-order': 'When a value resolves first-stage indices, they move to the second stack in their original order. That keeps the second stack ordered, so its top always resolves first.',
  'alt-pairwise': 'For each index, scan right and count the greater values until the second one. This is correct and simple, but it may look at every later value for every index, so the work grows with the square of the length.',
  'alt-heaps': 'Keep two heaps of pending indices keyed by value, and move entries between them as larger values arrive. The logic is correct, but each move costs a logarithmic heap operation.',
  'alt-single-stack': 'One stack alone cannot tell a first greater value from a second one, because an index is popped as soon as it finds its first greater value. The second stage needs somewhere to wait.',
  'chosen-strategy': 'Use two monotonic stacks: each index moves from the first stack to the second when it finds its first greater value, and leaves the second when it finds its second. Each index moves at most once per stage, so the scan is linear.',
  'implement-resolve-second': 'For each value, first pop every index on the second stack that it is greater than. Each such index has now found its second greater value.',
  'implement-promote-first': 'Indices on the first stack that this value is greater than have found their first greater value. They move to the second stack in their original order.',
  'implement-wait-first': 'When nothing resolves or moves, the current index simply joins the first stack. It is still waiting for its first greater value.',
  'implement-return-answers': 'Once the scan ends, every index still holding -1 was never resolved. The answers array is returned.',
  'walkthrough': 'Follow the complete trace from the first value to the final answers. Each step shows the two stacks and the answers found so far.',
}

// Trace beats for the implementation scenes, filtered from the run frames.
const TRACE = {
  'implement-resolve-second': { match: f => f.phase === 'scan' && f.resolved.length > 0, lead: 'Second-stage indices resolve first.', empty: 'No index on the second stack is greater than the value here, so nothing resolves in this input.' },
  'implement-promote-first': { match: f => f.phase === 'scan' && f.moved.length > 0, lead: 'Indices with a first greater value move forward.', empty: 'No first-stage index is passed by a greater value in this input.' },
  'implement-wait-first': { match: f => f.phase === 'scan' && f.resolved.length === 0 && f.moved.length === 0, lead: 'The current index waits on the first stack.', empty: 'Every index in this input is resolved or promoted in the same step, so nothing only waits.' },
  'implement-return-answers': { match: f => f.phase === 'done', lead: 'The scan is finished.', empty: 'The answers are returned.' },
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const trace = TRACE[scene.id]
  if (trace) {
    if (!run) return []
    const beats = run.frames.filter(trace.match).map(step => ({ title: scene.title, narration: `${trace.lead} ${step.message}`, step }))
    return beats.length ? beats : [{ title: scene.title, narration: trace.empty }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
