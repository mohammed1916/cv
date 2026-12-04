// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  single: [6],
  interiorGap: [10, 12, 14, 11],
  duplicateHidesGap: [3, 4, 4, 6],
  zeroStart: [0, 2, 1],
  upperBound: [98, 100, 99],
  repeatedValue: [7, 7],
}

// Each edge-case scene that shows an example, keyed by scene id.
export const edgeSceneExamples = {
  'edge-single-value': 'single',
  'edge-interior-gap': 'interiorGap',
  'edge-duplicate-hides-gap': 'duplicateHidesGap',
  'edge-zero-start': 'zeroStart',
  'edge-upper-bound': 'upperBound',
  'edge-repeated-value': 'repeatedValue',
}

// Pure reference answer for a teaching input: distinct values whose span equals their count.
export function consecutive(values) {
  const distinct = new Set(values).size === values.length
  const span = Math.max(...values) - Math.min(...values) + 1
  return distinct && span === values.length
}

// Trace phases each implementation scene draws from.
const SCENE_PHASES = {
  'setup-seen': ['setup'],
  'scan-value': ['scan'],
  'record-value': ['add'],
  'repeat-return': ['duplicate'],
  'span-return': ['span'],
}

// One explanatory sentence per trace phase, added after the frame's own message.
const WHY = {
  setup: 'The seen set is the memory of earlier values, so it begins empty.',
  scan: 'Each value is checked against the set before anything is recorded, which is how a repeat is caught.',
  add: 'The running smallest and largest values are kept beside the set, so the span is ready at the end.',
  duplicate: 'A repeat breaks the distinct requirement, so the answer is false at once. The span is not needed. ',
  span: 'With distinct values, a span equal to the count means no integer is missing inside the interval.',
}

const TEXT = {
  'input-output': 'The input is an object with an nums array of integers, holding 1 to 40 values from 0 to 100. The answer is true when the values are distinct and fill one unbroken integer interval, and false otherwise.',
  'expected-answer': 'For the current input, the answer is shown below. It depends only on the set of values and their span, not on the order they appear in the array.',
  'distinct-span-rule': 'A consecutive array needs two things: every value appears once, and no integer is missing between the smallest and largest value. Both conditions must hold at the same time. Checking only one of them is not enough.',
  'edge-single-value': 'One value always forms a consecutive interval of length one. Its span is one, and it holds one value, so the answer is true.',
  'edge-interior-gap': 'The values 10, 11, 12, and 14 are distinct, but 13 is missing inside the span. The span from 10 to 14 is five, while only four values are present, so the answer is false.',
  'edge-duplicate-hides-gap': 'In 3, 4, 4, 6 the span from 3 to 6 is four, which matches the four values. The repeated 4 hides the missing 5, so the answer is false.',
  'edge-zero-start': 'Zero is an ordinary value in this domain, and the order of the array does not matter. The values 0, 2, and 1 are distinct and fill the interval from 0 to 2, so the answer is true.',
  'edge-upper-bound': 'The largest allowed value is 100, and the same span test works at that bound. The values 98, 99, and 100 fill an interval of three integers, so the answer is true.',
  'edge-repeated-value': 'The values 7 and 7 have a span of one, which does not match two values. The repeat is caught while the array is scanned, so the answer is false.',
  'edge-two-adjacent': 'Two distinct adjacent values, such as 5 and 6, have a span of two and hold two values. The same rule applies with no special case, so the answer is true whenever the two values differ by exactly one.',
  'edge-empty': 'The problem needs at least one value, so an empty array is rejected by the input check before any step runs. The visualizer never builds a trace for it. Only arrays with one to forty values reach the steps.',
  'span-from-count': 'A set of n distinct integers that fills an interval has a largest value minus its smallest value equal to n minus one. So the span tells you how many integers the interval must hold. If the span does not match the count, something is missing.',
  'distinct-first': 'A span can be fooled by repeated values, because a repeat adds to the count without adding to the span. The distinctness check therefore has to run alongside the span. Both checks together make the test correct.',
  'seen-set-check': 'A set of seen values answers whether a value has appeared in one step on average. Recording the running minimum and maximum in the same pass gives the span without a second scan. One pass over the array is enough.',
  'sort-then-scan': 'Sorting the values places duplicates and gaps next to each other. One scan then checks that each value is exactly one more than the previous. The sort dominates the cost, so the work grows with n log n.',
  'compare-every-pair': 'Comparing every pair of values finds any duplicate, which takes about n squared checks. It is correct, but the work grows quickly as the array grows. It is a useful baseline, not the method to ship.',
  'bool-table-over-range': 'A table with one flag per integer in the range marks which values appear. A flag that is already set means a duplicate, and an unset flag inside the range means a gap. Its cost follows the size of the range, not the number of values.',
  'chosen-strategy': 'The chosen method uses one set to catch duplicates and one pass to track the minimum and maximum. It then compares the span with the number of values. The work stays linear in the number of values and needs no range-sized table.',
}

// One beat per trace frame for implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} ${WHY[step.phase] ?? ''}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'repeat-return' ? 'No value repeats in this input, so this return does not run. The span check decides the answer.' : 'This operation is not needed for the current input.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
