// Pure learning-step logic for 1664. No JSX here: the React scenes live in LearningScenes.jsx.
import { buildTrace } from './algorithm.js'

// Authored examples only. None of them is copied from a LeetCode statement.
export const EDGE_EXAMPLES = {
  single: { label: 'One value', input: [7] },
  uniformOdd: { label: 'Uniform odd length', input: [6, 6, 6] },
  noFair: { label: 'No fair deletion', input: [2, 5, 9, 1] },
  oneFair: { label: 'One fair deletion', input: [4, 1, 2, 5, 6] },
  evenLength: { label: 'Even length, one fair deletion', input: [3, 1, 4, 1, 5, 2] },
  longRun: { label: 'Long run: eight values', input: [10, 20, 30, 40, 50, 60, 70, 80] },
}

export const EXAMPLE_LIST = Object.values(EDGE_EXAMPLES).map(({ label, input }) => ({ label, input: JSON.stringify(input) }))

// Each implementation scene shows the trace frames of exactly one phase.
export const PHASE_OF_SCENE = {
  'impl-start': 'start',
  'impl-scan': 'scan',
  'impl-decide': 'decide',
  'impl-done': 'done',
}

const WHY = {
  start: 'These two totals are the base for every later deletion check.',
  scan: 'Removing index i shifts every later value one place, so its parity flips.',
  decide: 'A deletion is fair only when the two new sums are equal.',
  done: 'Every index has now been tested exactly once.',
}

const edgeResult = key => buildTrace(EDGE_EXAMPLES[key].input).result

const TEXT = {
  'input-output': 'The input is an array of positive integers from 1 to 100. The output is one number: how many single deletions leave equal sums at even and odd indices.',
  'expected-count': 'Each index is tested by removing that one value. A fair index adds one to the count, and the answer is the total count.',
  'req-parity-shift': 'Deleting one value moves every later value one place to the left. Each later value therefore changes index parity, so an even index becomes odd and the reverse. The deletion point decides which values change parity.',
  'req-prefix-suffix': 'Values before the deletion keep their index parity. Values after it flip parity, so their sums swap sides. Pairing the unchanged left sums with the flipped right sums gives both new totals.',
  'req-equal-sums': 'A deletion is fair when the new even-index sum equals the new odd-index sum. Both sums must be compared after the shift, not before it. Equal sums mean the remaining array balances between the two parities.',
  'req-count-each-index': 'Every index is a separate candidate, so the answer counts indices rather than distinct values. Two equal values at different indices can give different results. Each fair index adds exactly one to the count.',
  'req-value-range': 'The visual accepts an array of 1 to 20 values. Each value is a whole number from 1 to 100. Inputs outside those limits are rejected before the trace runs.',
  'intuition-totals-once': 'One scan gives the even-index total and the odd-index total. Those two totals are the starting point for every deletion. Recomputing them for each deletion would repeat the same work.',
  'intuition-flip-right-side': 'For a deletion at index i, values left of i keep their parity. Values right of i flip parity, so the right side\'s odd sum becomes the new even sum. Only the running sums and the totals are needed.',
  'intuition-running-sums': 'Walk left to right and keep the sums of the values already passed, one per parity. Subtracting those from the totals gives the right side without a second pass. Each index is then checked with constant work.',
  'alt-rebuild-each-deletion': 'Delete index i, build a new array, and sum its even and odd positions. Repeat for every index. This is correct and simple, but each deletion costs a full pass, so the total is O(n^2).',
  'alt-prefix-suffix-arrays': 'Store prefix sums for each parity and suffix sums for each parity in extra arrays. A deletion then reads two stored values and adds them. This is O(n) time and O(n) space, more memory than the running version needs.',
  'alt-neighbour-check': 'Checking only the neighbours of a deleted index misses that every later value changes parity. A single deletion can change the balance across the whole tail. A local check therefore gives wrong counts.',
  'chosen-running-totals': 'The chosen method computes two totals once, then scans with two running sums. Each index is tested with constant work. The time is O(n) and the extra space is O(1).',
  'walkthrough': 'The walkthrough runs the full trace for the selected input, one frame at a time. Each frame shows the code line and the sums it uses.',
}

function beatsFromPhase(scene, run) {
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = run.frames.filter(frame => frame.phase === phase)
  return frames.map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`, step }))
}

function edgeBeat(scene, key, text) {
  return [{ title: scene.title, narration: `${text} The answer for this example is ${edgeResult(key)}.`, edge: key }]
}

// Narration for one scene. Every beat is 2 to 4 sentences. Implementation beats come from the trace frames.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (PHASE_OF_SCENE[scene.id]) {
    const beats = beatsFromPhase(scene, run)
    if (beats.length) return beats
  }
  if (scene.id === 'edge-single-value') return edgeBeat(scene, 'single', 'The array [7] has one value. Deleting it leaves no values, so both sums are 0 and they are equal.')
  if (scene.id === 'edge-uniform-odd') return edgeBeat(scene, 'uniformOdd', 'The array [6,6,6] has odd length and equal values. Deleting any index leaves two equal values, so both sums match. Every position therefore counts.')
  if (scene.id === 'edge-no-fair') return edgeBeat(scene, 'noFair', 'The array [2,5,9,1] has even-index total 11 and odd-index total 6 before any deletion. After each single removal the two sums still differ. So no index counts.')
  const text = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
