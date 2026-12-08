// Scene-to-beat planner for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { teachingDefinition } from './teaching.js';
import { CASES, FLOW, formatInput, describeState } from './flow.js';
import { caseLearningSteps } from '../../components/shared/caseLessons.js';

export { CASES, FLOW };
// Case beats: each case reaches its own state in the teaching trace.
const caseBeats = caseLearningSteps(teachingDefinition, CASES, { describeState, formatInput });

// Authored teaching inputs. They are independently written for the visualizer, not copied from any statement.
// Each answer is the minimum XOR sum over all rearrangements of nums2.
export const edgeExamples = {
  singlePair: { nums1: [6], nums2: [9], answer: 15 },
  identicalValues: { nums1: [5, 5], nums2: [5, 5], answer: 0 },
  duplicateValues: { nums1: [4, 9, 9], nums2: [9, 4, 4], answer: 13 },
  tiedPairings: { nums1: [6, 6], nums2: [1, 6], answer: 7 },
  pairingChoice: { nums1: [2, 5, 9], nums2: [4, 1, 7], answer: 14 },
  largeValues: { nums1: [1023], nums2: [512], answer: 511 },
}

const ex = edgeExamples

// Each edge-case scene has exactly one beat. The text quotes the authored example's values and answer.
const EDGE = {
  'edge-single-pair': () => [
    `With one first-array value and one second-array value, there is no choice to make.`,
    `The only pair is ${ex.singlePair.nums1[0]} and ${ex.singlePair.nums2[0]}, whose XOR is ${ex.singlePair.answer}.`,
    `So the answer is ${ex.singlePair.answer}.`,
  ],
  'edge-identical-pair': () => [
    `Two equal values XOR to 0, because every bit matches.`,
    `In this example both first-array values are ${ex.identicalValues.nums1[0]} and both second-array values are ${ex.identicalValues.nums2[0]}.`,
    `Every pairing costs 0, so the answer is ${ex.identicalValues.answer}.`,
  ],
  'edge-duplicate-values': () => [
    `Equal values in nums2 are still separate positions, so each one is its own candidate.`,
    `Here nums2 holds two ${ex.duplicateValues.nums2[1]}s and two ${ex.duplicateValues.nums2[0]}s, and each copy can be chosen once.`,
    `The cheapest arrangement pairs the first ${ex.duplicateValues.nums1[0]} with a ${ex.duplicateValues.nums2[1]}, one ${ex.duplicateValues.nums1[1]} with the ${ex.duplicateValues.nums2[0]}, and the last ${ex.duplicateValues.nums1[2]} with the other ${ex.duplicateValues.nums2[2]}, so the answer is ${ex.duplicateValues.answer}.`,
  ],
  'edge-tied-pairings': () => [
    `Two different assignments can cost exactly the same.`,
    `For nums1 = [${ex.tiedPairings.nums1}] and nums2 = [${ex.tiedPairings.nums2}], both pairings sum to ${ex.tiedPairings.answer}.`,
    `A tie does not change the stored cost, so the answer is ${ex.tiedPairings.answer}.`,
  ],
  'edge-pairing-choice': () => [
    `The pairing changes the total, even though the values are the same.`,
    `For nums1 = [${ex.pairingChoice.nums1}] and nums2 = [${ex.pairingChoice.nums2}], six arrangements exist and their totals differ.`,
    `The smallest total is ${ex.pairingChoice.answer}, which is the answer.`,
  ],
  'edge-no-cost-yet': () => [
    `A mask that no path has reached yet has no stored cost.`,
    `The first candidate that reaches it always becomes its cost, because any number beats "no cost yet".`,
    `In the pairing example, each mask with one bit set gets its first candidate stored immediately, and a later candidate can only lower it.`,
  ],
  'edge-large-values': () => [
    `XOR works bit by bit, so large values need no special handling.`,
    `${ex.largeValues.nums1[0]} XOR ${ex.largeValues.nums2[0]} keeps the bits that differ, which gives ${ex.largeValues.answer}.`,
    `The answer for this input is ${ex.largeValues.answer}.`,
  ],
  'edge-full-mask': () => [
    `The answer is not the cheapest partial mask.`,
    `A partial mask has only some first-array values assigned, so its cost can be small and still incomplete.`,
    `The answer is read from the full mask after every second-array position is used, which is ${ex.pairingChoice.answer} in this example.`,
  ],
}

const TEXT = {
  'input-output': run => [
    `The input is two arrays, nums1 and nums2, of the same length n.`,
    `The output is the smallest XOR sum after nums2 is rearranged.`,
    ...(run?.input ? [`This run has n = ${run.input.nums1.length}.`] : []),
  ],
  'expected-answer': run => [
    `Each pair contributes the XOR of its two values, and the total is the sum of those pairs.`,
    `The answer is the smallest total over every rearrangement of nums2.`,
    ...(run ? [`For this run the answer is ${run.result}.`] : []),
  ],
  'assignment-rule': () => [
    `Each first-array value must be paired with a different second-array value.`,
    `The pairing is a rearrangement, so every second-array value is used exactly once.`,
    `The total is the sum of the pair XORs, and the visualizer minimizes that total.`,
  ],
  'mask-state': () => [
    `A mask has one bit for each second-array position, set when that position is already paired.`,
    `Its number of set bits says how many first-array values are assigned.`,
    `So the mask alone tells which first-array value comes next.`,
  ],
  'one-cost-per-mask': () => [
    `Two histories that pair the same second-array positions have the same remaining choices.`,
    `Only the cheapest cost for that mask can matter for the future.`,
    `So one stored value per mask is enough.`,
  ],
  'bit-count-next': () => [
    `The next first-array value is at index equal to the number of set bits.`,
    `Each unused second-array position is one candidate pair.`,
    `A candidate's new cost is the old mask cost plus that pair's XOR.`,
  ],
  'brute-permutations': () => [
    `The direct method tries every rearrangement of nums2 and keeps the smallest sum.`,
    `It is correct, but it checks n! orders, which grows too quickly.`,
  ],
  'recursive-search': () => [
    `A recursive search pairs the next first-array value with each unused second-array position.`,
    `Without storing results, the same set of used positions is explored again through different orders.`,
  ],
  'mask-dp': () => [
    `The mask DP stores the best cost for each set of used positions.`,
    `That gives 2^n masks, and each mask tries at most n transitions.`,
  ],
  'chosen-mask-dp': () => [
    `Use the mask DP: one stored cost per mask, and transitions from each mask to each larger mask.`,
    `The answer is the stored cost for the full mask, after every second-array position is used.`,
  ],
  walkthrough: () => [
    `The walkthrough replays the full trace, one frame at a time.`,
    `Each frame shows the mask, the candidate pair and the stored costs that the solver used.`,
  ],
}

// One narrated note per trace phase. The frame's own message supplies the specific values.
const PHASE_NOTE = {
  start: 'The empty mask is the starting state: no second-array position is used, and its cost is 0.',
  inspect: 'Before anything is stored, the candidate pair and its XOR are read from the current mask.',
  update: 'The candidate cost is compared with the cost already stored for the next mask, and only a smaller value replaces it.',
  done: 'When the full mask is reached, every second-array position is used, and its stored cost is the answer.',
}

const IMPLEMENTATION = ['start', 'inspect', 'update', 'done']

// Frames for an implementation scene come from the same trace the walkthrough uses.
export function getLearningSteps({ scene, run }) {
  const cased = caseBeats(scene);
  if (cased) return cased;
  if (IMPLEMENTATION.includes(scene.id)) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === scene.id)
    if (frames.length) {
      return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[scene.id]}`, step }))
    }
    return [{ title: scene.title, narration: `This trace has no ${scene.id} frame for the current input.` }]
  }
  const lines = EDGE[scene.id] ? EDGE[scene.id]() : TEXT[scene.id] ? TEXT[scene.id](run) : [scene.title]
  return [{ title: scene.title, narration: lines.join(' ') }]
}
