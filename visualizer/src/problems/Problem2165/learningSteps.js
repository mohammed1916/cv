// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  single: 7,
  zero: 0,
  zeroInside: 4002,
  negative: -2050,
  repeated: 2212,
  negativeZeros: -100000000001,
}

// Implementation scenes draw from trace frames whose phase matches. Phase 'lead' and 'negative' are separate scenes.
const FRAME_PHASES = {
  'sort-digits': ['sort'],
  'choose-lead': ['lead'],
  'negative-order': ['negative'],
  result: ['done'],
}

const FALLBACK = {
  'choose-lead': 'This input is either zero or already starts with its smallest non-zero digit, so no digit moves to the front.',
  'negative-order': 'This input is not negative, so the descending order for negative numbers does not run.',
}

const TEXT = {
  'input-output': [
    'The input is one integer with at most 12 digits, and it may be negative. The output is the smallest number that can be made by rearranging its digits.',
    'The sign stays the same, and the result must not begin with a zero.',
  ],
  'expected-answer': [
    'For the current input, the answer is shown below. It is the value after the digits are rearranged, and it is compared as a number, not as text.',
  ],
  'smallest-lead': [
    'Digits to the left count for more, so the first digit matters most. For a positive number, the first digit must be the smallest non-zero digit.',
    'Zeros are allowed after the first digit, but never in front of it.',
  ],
  'sort-then-fix': [
    'Sorting the digits in ascending order gives the smallest arrangement of those digits. That arrangement may start with zero, which is not allowed.',
    'Moving the smallest non-zero digit to the front fixes that, and the rest stay in ascending order.',
  ],
  'negative-flip': [
    'For a negative number, a larger magnitude means a smaller value. So the magnitude should be as large as possible.',
    'Sorting the digits in descending order makes the magnitude largest, and the value as small as possible.',
  ],
  'chosen-strategy': [
    'Sort the digits once, then apply the rule for the sign. The positive rule moves one digit to the front, and the negative rule reverses the order.',
    'This takes time that depends only on the number of digits.',
  ],
  'try-permutations': [
    'The most direct method tries every arrangement of the digits and keeps the smallest valid one. It is correct, but the number of arrangements grows factorially with the number of digits.',
  ],
  'bucket-digits': [
    'Digits are only 0 to 9, so the counts can be stored in ten buckets and then written out in order. This is correct and runs in linear time for the digits.',
    'It needs the same placement rules as sorting, so it is an alternative rather than a simpler method.',
  ],
  'sort-and-move': [
    'Sorting once and then moving the smallest non-zero digit to the front gives the answer with one pass after the sort. This is the method the visualizer uses.',
  ],
}

const EDGE = {
  'edge-single-digit': `Take ${edgeExamples.single}. There is only one digit, so there is nothing to rearrange and the answer is ${edgeExamples.single}.`,
  'edge-zero': `Take ${edgeExamples.zero}. Its only digit is zero, and a lone zero is already the smallest valid value, so the answer is 0.`,
  'edge-zero-inside': `Take ${edgeExamples.zeroInside}. The zeros cannot lead, so the smallest non-zero digit 2 moves to the front, giving 2004.`,
  'edge-negative': `Take ${edgeExamples.negative}. The sign stays negative, so the magnitude digits are sorted in descending order to get 5200, and the answer is -5200.`,
  'edge-repeated-digits': `Take ${edgeExamples.repeated}. Two 2s appear, and both are kept, so the sorted digits 1222 keep that multiplicity and the answer is 1222.`,
  'edge-negative-zeros': `Take ${edgeExamples.negativeZeros}. Ten zeros and two ones stay in place as digits, and the descending magnitude 110000000000 gives the answer -110000000000.`,
  'edge-all-equal': 'When every digit is the same, every arrangement is identical. The rearrangement does not change the number, so the answer equals the input.',
  'edge-largest-magnitude': 'Twelve digits is the largest size the visualizer accepts. The result still fits exactly in a JavaScript number, so the arithmetic stays exact.',
}

// One beat per frame for the implementation scenes; a text beat for the scenes that have no matching frame.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const steps = run?.frames?.filter(frame => phases.includes(frame.phase)) ?? []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? `${scene.title} has no matching step for this input.` }]
  }
  if (scene.id === 'rearrange-rule') {
    const input = run?.input?.num
    const narration = input === undefined
      ? 'Every digit must be used exactly once. The sign is kept, and the number may not start with a zero.'
      : `The digits of ${input} must all be used exactly once. The sign stays the same, and the result may not start with a zero, so the answer for this input is ${run.result}.`
    return [{ title: scene.title, narration }]
  }
  if (scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: `For the current input, the answer is ${run?.result ?? 'not yet computed'}.` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id] }]
  if (TEXT[scene.id]) return TEXT[scene.id].map(narration => ({ title: scene.title, narration }))
  return [{ title: scene.title, narration: scene.title }]
}
