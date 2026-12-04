// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: [5],
  repeats: [4, 4],
  pair: [6, 7],
  gap: [2, 4],
  boundary: [0, 2, 40],
  mixed: [1, 1, 1, 3, 39, 40],
}

const show = values => `[${values.join(', ')}]`

// Each edge-case scene names the example it teaches with.
const EDGE = {
  'edge-single-value': { example: 'single', text: 'A single value occurs once and has no neighbours in the array, so it is lonely. Nothing else can block it.' },
  'edge-repeats': { example: 'repeats', text: 'A value that occurs twice is not lonely, even though no neighbour is present. The count must be exactly one.' },
  'edge-adjacent-pair': { example: 'pair', text: 'Two values one apart are each other’s neighbour, so neither is lonely. Each value is blocked by the other.' },
  'edge-gap-of-two': { example: 'gap', text: 'Values two apart are not neighbours, because the neighbours are only one less and one more. Both values stay lonely.' },
  'edge-zero-and-max': { example: 'boundary', text: 'Zero has no value below it and 40 has no value above it, so both are checked the same way. An absent neighbour never blocks a value.' },
  'edge-triple-occurrence': { example: 'mixed', text: 'The value 1 occurs three times, so it is never lonely. The value 3 occurs once and has no neighbour present, so it is lonely.' },
  'edge-top-of-range': { example: 'boundary', text: 'The top value 40 is lonely here because 39 is absent. A value at the top of the range has only one neighbour to check.' },
  'edge-mixed-run': { example: 'mixed', text: 'Several outcomes appear in one input: a repeated value, a pair of neighbours, and one lonely value. Each value gets its own check.' },
}

const TEXT = {
  'input-output': 'The input is an array of integers from 0 to 40, given as JSON, with 1 to 40 values. The output is every lonely value, in ascending order.',
  'expected-answer': 'For the current input, the answer is the list of values that pass the lonely test. The order of the list is ascending.',
  'lonely-rule': 'A value is lonely when it occurs exactly once and neither value one less nor value one more appears in the array. Both neighbour checks must pass.',
  'occurrence-means-one': 'Occurrences are the first filter: a value that appears twice or more is never lonely. Counting each value once makes that test a single lookup.',
  'neighbours-are-values': 'Neighbours are the integers one less and one more than a value, not the positions beside it in the array. Any copy of x - 1 or x + 1 anywhere in the array blocks x.',
  'count-then-check': 'Counting is a separate pass from checking, so each count is final before a value is judged. The check then asks only about the value and its two neighbours.',
  'pairwise-scan': 'Compare each value with every other value and ask whether any is equal or adjacent. The answer is correct, but the number of comparisons grows with the square of the array length.',
  'sorted-scan': 'Sorting places neighbours next to each other, so each value only needs to look at its sorted neighbours. The sort costs time that grows with n log n.',
  'count-map': 'A map from value to count answers both questions with a lookup: how often a value occurs, and whether a neighbour key exists. One pass builds the map, and each distinct value is then checked once.',
  'chosen-strategy': 'Count with a map, then check each distinct value in ascending order with map lookups for its count and neighbours. Sorting only the distinct values keeps the output in order.',
}

// Implementation scenes draw from the trace frames of one phase each.
const FRAME_PHASES = {
  'count-values': ['count'],
  'check-neighbours': ['check'],
  'record-lonely': ['lonely'],
  'return-result': ['done'],
}

const FRAME_TEXT = {
  'count-values': 'Each value is read once, and the map keeps how many times it occurs.',
  'check-neighbours': 'Each distinct value is checked: its count must be one, and its neighbours must be absent from the map.',
  'record-lonely': 'This value passed both tests, so it joins the lonely list.',
  'return-result': 'Every distinct value has been checked, so the lonely list is final.',
}

// Trace-derived beats for implementation scenes, or one text beat for every other scene.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const steps = (run?.frames ?? []).filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${FRAME_TEXT[scene.id]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `${FRAME_TEXT[scene.id]} No trace frame matches this scene for the current input.` }]
  }
  const edge = EDGE[scene.id]
  if (edge) {
    const result = buildTrace({ nums: edgeExamples[edge.example] }).result
    return [{ title: scene.title, narration: `${edge.text} Expected result for this example: ${show(result)}.` }]
  }
  if (scene.id === 'lonely-rule' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the lonely values are ${show(run.result)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
