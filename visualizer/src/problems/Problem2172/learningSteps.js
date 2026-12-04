// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example below is authored for this visualizer. None is copied from a problem statement.
import { buildTrace } from './algorithm.js'

// At most six authored inputs for the edge-case scenes. Each is { nums, slots } as buildTrace expects.
export const edgeExamples = {
  oneSlotPair: { nums: [6, 5], slots: 1 },
  spareSlots: { nums: [4, 6], slots: 3 },
  repeated: { nums: [3, 3, 3, 3], slots: 2 },
  zeroAnd: { nums: [8, 4], slots: 2 },
  fullCapacity: { nums: [7, 1, 6, 2], slots: 2 },
  largest: { nums: [15, 15], slots: 1 },
}

// Which authored example, if any, each requirement scene demonstrates.
const EXAMPLE_FOR = {
  'slot-capacity-rule': 'oneSlotPair',
  'edge-one-slot-pair': 'oneSlotPair',
  'edge-spare-slots': 'spareSlots',
  'edge-repeated-values': 'repeated',
  'edge-zero-and': 'zeroAnd',
  'edge-full-capacity': 'fullCapacity',
  'edge-largest-values': 'largest',
}

// Frame phase drawn by each implementation scene; the trace has start, mask and done phases.
const IMPLEMENTATION_PHASE = {
  'units-setup': 'start',
  'mask-transitions': 'mask',
  'result-answer': 'done',
}

const PHASE_NOTE = {
  start: 'Each slot is split into two units, and a mask records which units are filled.',
  mask: 'Each mask is one occupancy pattern, and its last placed number goes into one of its filled units.',
  done: 'Every mask has been computed, so the answer is the largest total stored.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with nums and slots. The nums array holds up to six integers from 1 to 15, and slots is a count from 1 to 3. The output is one integer: the largest total of each number AND its slot index.',
  'expected-answer': 'The answer is the best total over every valid placement, where each slot takes at most two numbers. Leaving a slot empty is allowed. The visualizer computes this value with the trace below.',
  'slot-capacity-rule': 'Each slot takes at most two numbers, and each number goes into exactly one slot. A number contributes its AND with the slot index, where slot indexes run from 1 to slots. The example below has one slot, so both numbers must share it.',
  'edge-one-slot-pair': 'A single slot can hold two numbers and no more. With two numbers and one slot, both must share that slot.',
  'edge-spare-slots': 'Spare capacity is allowed, so some slots may stay empty. Here 4 contributes nothing in any slot, while 6 gains 2 in slot 2.',
  'edge-repeated-values': 'Equal values are separate numbers, so each copy takes its own capacity. Two copies of 3 fill one slot, and the other two fill another.',
  'edge-zero-and': 'A total of zero is possible when every AND is zero. Eight and four share no set bit with slot indexes 1 or 2.',
  'edge-full-capacity': 'When nums has exactly two numbers per slot, every unit must be filled. The mask ends at the full pattern, so no slot has room left.',
  'edge-largest-values': 'The value 15 has all low four bits set, so its AND with a slot index is the slot index itself. Two copies in slot 1 each contribute 1.',
  'edge-single-number': 'One number occupies one unit, and the other unit in its slot stays free. Its total is its AND with whichever slot it lands in. Choosing that slot is the whole decision.',
  'edge-over-capacity': 'The parser rejects more numbers than the slots can hold, since each slot takes two at most. The visualizer never runs the trace on such an input. The error message names the limit so the input can be corrected.',
  'split-slots': 'Each slot can hold two numbers, so it is treated as two units. Filling slots then becomes filling units with numbers. A mask with two bits per slot records which units are filled.',
  'mask-tracks-units': 'The number of set bits in a mask is how many numbers have been placed. So the next number to place is always the one at index equal to that count, minus one. The mask alone describes the state.',
  'order-by-popcount': 'Numbers are placed in input order, so the count of set bits tells which number was placed last. Smaller masks are finished before larger ones, so each mask only needs masks already computed. One increasing loop over the masks fills the whole table.',
  'brute-force-assignments': 'Try every way to assign each number to a slot, with at most two per slot. This is exact, but the number of assignments grows quickly with the count of numbers. The test oracle uses this idea on small inputs.',
  'greedy-largest-and': 'Repeatedly place the number whose best AND is largest. It is easy to write, but a choice that looks best now can block a better full placement. Without a proof, it is not safe.',
  'bitmask-units': 'Track the placed numbers with a mask over the units, and keep the best total for each mask. Each mask extends one smaller mask by one more number. This covers every placement exactly.',
  'chosen-strategy': 'Use a bitmask DP over the 2 × slots units. Each mask stores the best total for the numbers placed in its units, so the table is exact. With at most three slots there are at most 64 masks, which is small.',
}

const answerLine = key => {
  const { nums, slots } = edgeExamples[key]
  return `For nums ${nums.join(', ')} and ${slots} slot${slots === 1 ? '' : 's'}, the best total is ${buildTrace(edgeExamples[key]).result}.`
}

// The authored example for a scene, with its computed answer. Null when the scene has no example.
export function exampleFor(sceneId) {
  const key = EXAMPLE_FOR[sceneId]
  if (!key) return null
  return { input: edgeExamples[key], result: buildTrace(edgeExamples[key]).result }
}

function textBeat(scene, narration) {
  return [{ title: scene.title, narration }]
}

// One beat per frame for the implementation scenes; text beat when no frame matches.
function implementationBeats(scene, run) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
  if (!steps.length) return textBeat(scene, `${scene.title}: this step is shown once the trace has frames for it.`)
  return steps.map(step => ({ title: scene.title, narration: `${PHASE_NOTE[phase]} ${step.message}`, step }))
}

// Beats for one scene. Requirement scenes use authored text and their example; implementation scenes use trace frames.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASE[scene.id]) return implementationBeats(scene, run)
  if (scene.id === 'expected-answer') {
    const answer = run ? `For this input the expected answer is ${run.result}.` : 'The expected answer appears once an input is run.'
    return textBeat(scene, `${TEXT[scene.id]} ${answer}`)
  }
  const key = EXAMPLE_FOR[scene.id]
  if (key) return textBeat(scene, `${TEXT[scene.id]} ${answerLine(key)}`)
  return textBeat(scene, TEXT[scene.id] ?? scene.title)
}
