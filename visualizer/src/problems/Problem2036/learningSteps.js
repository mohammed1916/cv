// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every input here is authored for teaching; none is copied from a problem statement.

// Six authored inputs shared by the edge-case scenes. The expected answers are checked by learningSteps.test.mjs.
export const edgeExamples = {
  single: [-7],
  zeros: [0, 0, 0],
  negatives: [-3, -1, -2],
  evenWinner: [1, -4],
  restart: [-5, 10, -2],
  extremes: [100000, -100000, 100000],
}

// Which example each edge-case scene shows.
export const edgeSceneInputs = {
  'edge-single-value': 'single',
  'edge-nonempty-required': 'single',
  'edge-zero-value': 'zeros',
  'edge-all-negative': 'negatives',
  'edge-same-sign-neighbors': 'negatives',
  'edge-even-winner': 'evenWinner',
  'edge-restart': 'restart',
  'edge-extreme-values': 'extremes',
}

// Implementation scenes: each one is a trace phase, and draws its beats from the frames of that kind.
export const implementationScenes = ['start', 'plus', 'minus', 'done']

const TEXT = {
  'input-output': 'The input is a nonempty array of whole numbers, with up to 60 values, each between -100000 and 100000. The output is one number: the largest sum of a contiguous subarray whose signs alternate. Only the sum is returned, not the subarray itself.',
  'expected-answer': 'The answer is the largest alternating sum over every nonempty contiguous subarray. For the current input, the answer is shown in the output below.',
  'alternating-rule': 'Inside the chosen subarray, the first value is added, the second is subtracted, the third is added again, and so on. A subarray of one value is just that value. Each choice of start and end gives one definite sum.',
  'edge-single-value': 'A single value is a subarray on its own, so it is the only choice when it is the best available. Here the only value is -7, so the answer is -7.',
  'edge-nonempty-required': 'The subarray must contain at least one value, so the answer cannot be zero from an empty choice. Here the -7 must still be chosen, which gives -7 rather than 0.',
  'edge-zero-value': 'A zero adds nothing whether it is added or subtracted, so it never lowers a sum. With every value zero, the answer is 0.',
  'edge-all-negative': 'When every value is negative, adding one value is the worst choice, but subtracting a negative adds to the sum. Here -1 followed by -2 gives -1 minus -2, which is 1, so the answer is 1.',
  'edge-same-sign-neighbors': 'Two neighbours with the same sign, such as -1 and -2, cannot both be added in one alternating run, because the second must be subtracted. Here -1 minus -2 is 1, which beats taking either value alone.',
  'edge-even-winner': 'An even-length subarray ends on a subtracted value. Here 1 followed by -4 gives 1 minus -4, which is 5, so subtracting a negative is what makes the winner.',
  'edge-restart': 'Sometimes the best choice starts again at a later value instead of extending the earlier run. Extending -5 with 10 gives -5 minus 10, which is -15, so it is better to start fresh at 10. Subtracting -2 then gives 12.',
  'edge-extreme-values': 'Large values follow the same rule, and the sums can grow well beyond a single value. Here 100000, minus -100000, plus 100000 gives 300000.',
  'two-states': 'Every subarray that ends at the current value has a last term that is either added or subtracted. Keeping the best sum for each of those two cases is enough to decide the next step.',
  'extend-or-restart': 'A new added state can start at the current value, or extend a subtracted state from earlier. A new subtracted state must extend an added state, because the sign must alternate.',
  'sign-flip': 'Moving one position flips the sign that the next value receives. That is why the two states swap roles as the scan goes from one value to the next.',
  'brute-force-subarrays': 'The simplest method checks every start and end, and computes the alternating sum for each subarray. It is correct, but with up to 60 values it does a large number of repeated additions.',
  'restart-per-start': 'For each start, a single run extends to the right while tracking the sign. This avoids recomputing the same subarray but still repeats work for every start.',
  'two-state-dp': 'Each value only needs the best plus-ending and minus-ending sums from the value before it. One pass gives the answer in linear time with two running numbers.',
  'chosen-strategy': 'Carry the best plus-ending and minus-ending sums forward through the array, and keep the largest value seen in either state. This is one pass with constant extra space.',
  'start': 'Nothing has been scanned yet, so neither running state holds a sum. Both start as negative infinity, which means no subarray exists yet.',
  'done': 'After the last value, the best value seen in either state is the answer. The scan has already compared every subarray that ends at each position.',
}

const IMPLEMENTATION_TEXT = {
  plus: 'Adding the current value either starts a new subarray here or extends a subtracted state. The larger of those two becomes the plus-ending sum.',
  minus: 'Subtracting the current value can only extend a plus-ending state, because a subtracted value must follow an added one. The minus-ending sum is the previous plus-ending sum minus this value.',
  start: 'Both running states begin empty. The best sum is not yet defined until a value is read.',
  done: 'The answer is the largest sum seen in either running state across the whole array.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (implementationScenes.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => (frame.kind ?? frame.phase) === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${scene.title}: no trace frame of this kind runs for the current input. ${IMPLEMENTATION_TEXT[scene.id] ?? ''}`.trim() }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
