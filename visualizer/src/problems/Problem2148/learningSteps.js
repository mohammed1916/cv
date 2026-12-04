// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example below is authored for this visualizer. None is copied from a problem statement.

export const edgeExamples = {
  single: [9],
  allEqual: [6, 6, 6],
  twoDistinct: [4, 2, 4],
  duplicateExtremes: [3, 8, 1, 8, 5, 1, 3],
  negativeMixed: [-7, 0, 5, -7, 12],
  extremeRange: [-100000, 0, 100000],
}

// Implementation scenes draw from the trace frame phase that they describe.
const PHASE_FOR_SCENE = {
  'bounds-scan': 'bounds',
  'check-values': 'check',
  'return-count': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 40 integers. The output is one number: how many values have a strictly smaller and a strictly larger value somewhere in the array.',
  'expected-answer': 'The answer is a count, so it is never negative. For the current input it is shown after the scan finishes.',
  'strict-rule': 'An element counts only when some other value is strictly smaller and some other value is strictly larger. Because the bounds are the smallest and largest values in the array, this means the element lies strictly between them. Copies of either bound fail, because nothing is strictly smaller than the minimum.',
  'edge-single-element': 'With one element there is nothing to compare it with. The smallest and largest values are the same number, so nothing lies strictly between them. The answer is 0.',
  'edge-all-equal': 'When every value is equal, the smallest and largest values are equal too. No value can be strictly above the smallest, so the count is 0.',
  'edge-two-distinct': 'With two distinct values, the bounds are exactly those two values. Copies of them sit on the bounds and never count, so the answer is 0.',
  'edge-duplicate-extremes': 'Repeated copies of the smallest and largest values all fail the test. Only values strictly between the bounds are counted, so the two 1s and the two 8s are skipped.',
  'edge-interior-copies': 'Repeated values strictly inside the bounds each count separately. Every copy is its own element, so each of the three 3s adds one to the answer.',
  'edge-negative-values': 'Negative values follow the same rule as positive ones. Here the bounds are -7 and 12, and 0 and 5 lie strictly between them, so the answer is 2.',
  'edge-extreme-range': 'Large magnitudes do not change the logic. The bounds are -100000 and 100000, and only 0 lies strictly between them, so the answer is 1.',
  'edge-empty-rejected': 'The problem needs at least one element, and the visualizer rejects an empty array before any step runs. An empty array has no smallest or largest value to compare against.',
  'extremes-are-boundaries': 'The minimum and maximum act as two walls around the array. A value strictly between the walls has something smaller and something larger, so it qualifies. Finding the walls takes one pass over the array.',
  'interior-test': 'A value qualifies when it is above the minimum and below the maximum. Those are two comparisons that use the same two numbers for every element. Both checks can happen in the same pass that reads the value.',
  'equal-copies-of-extremes': 'A copy of the minimum has no strictly smaller value, and a copy of the maximum has no strictly larger one. Equality with a bound is therefore a failure, not a tie that needs resolving.',
  'pairwise-search': 'For each value, scan the whole array for a strictly smaller value and a strictly larger one. This is correct, but every value triggers its own full scan. The work therefore grows with the square of the length.',
  'sort-and-trim': 'Sort a copy of the array so the smallest and largest values sit at the ends. Then count the values strictly between the ends, skipping equal copies of the ends. Sorting costs more than one pass, so this runs in O(n log n).',
  'min-max-scan': 'One pass finds the minimum and maximum. A second pass counts the values strictly between them. Both passes are linear, so the total work is O(n) with O(1) extra space.',
  'chosen-strategy': 'Use the minimum-and-maximum scan. It needs only the two bounds and a counter, and it follows the rule directly, so it is the simplest linear solution.',
  'bounds-scan': 'Find the smallest and largest values in the array. These two numbers define the interval that every element is tested against.',
  'check-values': 'Check each value against the bounds in order. A value is counted only when it is strictly between them.',
  'return-count': 'Return the number of values that were counted. Every value has been judged by this point, so the count is final.',
}

// Edge scenes that show an authored example, so the answer is always computed from a real trace.
const EXAMPLE_FOR_EDGE = {
  'edge-single-element': edgeExamples.single,
  'edge-all-equal': edgeExamples.allEqual,
  'edge-two-distinct': edgeExamples.twoDistinct,
  'edge-duplicate-extremes': edgeExamples.duplicateExtremes,
  'edge-interior-copies': edgeExamples.duplicateExtremes,
  'edge-negative-values': edgeExamples.negativeMixed,
  'edge-extreme-range': edgeExamples.extremeRange,
}

// Two-sentence narration for one trace frame. The input supplies the value a check frame refers to.
function narrateFrame(frame, run) {
  if (frame.phase === 'bounds') {
    return `${frame.message} Every value is judged against these two numbers, so they must be known before any value is checked. A repeated bound still counts as the bound.`
  }
  if (frame.phase === 'check') {
    const value = run.input.nums[frame.i]
    const counted = value > frame.low && value < frame.high
    if (counted) return `${frame.message} The running count is now ${frame.count}, because ${value} is above ${frame.low} and below ${frame.high}.`
    const reason = value === frame.low || value === frame.high ? 'it equals a bound, so it has no strictly smaller or larger partner' : 'it is outside the bounds'
    return `${frame.message} The running count stays at ${frame.count} because ${reason}.`
  }
  return `${frame.message} Only values strictly between the bounds were added, so this is the final answer.`
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrateFrame(step, run), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  if (scene.id === 'input-output' && run) {
    return [{ title: scene.title, narration: `This input has ${run.input.nums.length} values: ${run.input.nums.join(', ')}. ${TEXT[scene.id]}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
