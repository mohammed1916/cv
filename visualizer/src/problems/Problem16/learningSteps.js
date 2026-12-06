// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  exactTotal: { nums: [2, 4, 6, 8], target: 12 },
  aboveTarget: { nums: [1, 2, 9, 10], target: 0 },
  belowTarget: { nums: [3, -2, 7], target: 100 },
  allNegative: { nums: [-9, -7, -3, -1], target: -20 },
  repeatedAtLimit: { nums: [1000, 1000, 1000, -1000], target: 10000 },
  equalDistance: { nums: [-3, 0, 2, 3], target: 1 },
}

// Each edge-case scene names the example it teaches.
const EDGE_SCENES = {
  'edge-exact-target': 'exactTotal',
  'edge-answer-above': 'aboveTarget',
  'edge-answer-below': 'belowTarget',
  'edge-all-negative': 'allNegative',
  'edge-repeated-values': 'repeatedAtLimit',
  'edge-minimum-length': 'belowTarget',
  'edge-equal-distance': 'equalDistance',
  'edge-value-bounds': 'repeatedAtLimit',
}

const TEXT = {
  'input-output': 'The input is an array of integers and a target integer. The output is one number: the sum of exactly three array values that is closest to the target.',
  'expected-answer': 'The answer is a sum, not a triple of values. Several triples can share the same sum, and only the sum is returned.',
  'sum-rule': 'Pick three different positions in the array and add their values. Compare that sum with the target, and keep the sum whose distance to the target is smallest. Distance means the absolute difference, so a sum above and a sum below count the same way.',
  'sorted-order': 'Sorting the values first puts the candidates in order. Moving a pointer one step then changes the sum by a small, predictable amount. The sorted order is what makes the pointer moves safe.',
  'pointer-direction': 'With the first value fixed, the other two values sit at a left pointer and a right pointer. A sum below the target needs a larger value, so the left pointer moves right. A sum at or above the target needs a smaller value, so the right pointer moves left.',
  'fix-one-value': 'Fixing the first value turns the problem into a smaller one: find two values after it whose sum is closest to the target minus that first value. Each first position is tried once, so every triple is still covered.',
  'every-triple': 'The most direct method checks every triple of positions and keeps the closest sum. It is correct, but with n values there are about n cubed over six triples, which is too slow for the largest inputs.',
  'every-pair-scan': 'Fixing one value and then scanning every pair after it removes one loop, but it still tries every pair. The work is still cubic in the length of the array.',
  'sorted-two-pointer': 'Sorting once and then using two pointers for each first value tries only the useful pairs. The work is about n squared after the sort, which is the method this visualizer uses.',
  'chosen-strategy': 'Sort the values, fix each first value, and move two pointers inward. Each pointer move discards a set of pairs that cannot beat the current best distance.',
  'init': 'Sort a copy of the values and take the first three as the starting closest sum. Having a candidate before the search begins means every later sum has something to beat.',
  'fix_i': 'Choose the next first value and place the left pointer just after it and the right pointer at the end. Those two pointers cover every remaining pair for this first value.',
  'calc': 'Add the three values the pointers currently name. Then measure how far the sum is from the target.',
  'update': 'This sum is strictly closer to the target than the closest sum so far. The strict comparison means an equal distance does not replace the earlier sum.',
  'move_l': 'The sum is below the target, so a larger sum needs a larger value. Moving the left pointer right is the only move that can raise the sum.',
  'move_r': 'The sum is at or above the target, so a smaller sum needs a smaller value. Moving the right pointer left is the only move that can lower the sum.',
  'done': 'Every first value has been tried with every pair after it. The closest sum recorded so far is the answer.',
  'walkthrough': 'The full run is shown below in order. Each step names the pointers, the sum, and whether the closest sum changed.',
}

// Per-edge-case narration, filled with the answer that the trace computes for the example.
const EDGE_TEXT = {
  exactTotal: (r) => `Here one triple hits the target exactly: 2 + 4 + 6 = 12. Its distance is zero, so no other sum can be closer. The answer for this input is ${r.result}.`,
  aboveTarget: (r) => `Every sum here is at or above the target 0, so the closest sum is the smallest one. The first triple 1 + 2 + 9 = 12 is the smallest sum, and the answer is ${r.result}.`,
  belowTarget: (r) => `Only three values exist, so there is one triple, 3 + (-2) + 7 = 8. It is well below the target 100, and the answer is ${r.result}.`,
  allNegative: (r) => `All values are negative, and so is the target. The closest sum here is -19, one away from -20, and the answer is ${r.result}.`,
  repeatedAtLimit: (r) => `The values sit at the limits and repeat. Triples are 1000 + 1000 + 1000 = 3000 and 1000 + 1000 - 1000 = 1000, and the closest to 10000 is ${r.result}.`,
  equalDistance: (r) => `The sums 0 and 2 are both one away from the target 1. The update test is strict, so the first sum found, 0, stays as the closest, and the answer is ${r.result}.`,
}

export function solveEdge(name) {
  return buildTrace(edgeExamples[name])
}

// A trace beat speaks its reason and its message; a one-sentence beat also gets the phase explanation.
function beatNarration(step, phase) {
  const spoken = `${step.why ?? ''} ${step.message}`.trim()
  const sentences = spoken.split(/(?<=[.!?])\s+/).filter(Boolean).length
  return sentences >= 2 || !TEXT[phase] ? spoken : `${spoken} ${TEXT[phase]}`
}

// One beat per frame for the implementation scenes and every frame for the walkthrough; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace-filtered') {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: beatNarration(step, scene.id), step }))
  }
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: beatNarration(step, step.phase), step }))
  }
  const example = EDGE_SCENES[scene.id]
  if (example) {
    const solved = solveEdge(example)
    return [{ title: scene.title, narration: EDGE_TEXT[example](solved) }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
