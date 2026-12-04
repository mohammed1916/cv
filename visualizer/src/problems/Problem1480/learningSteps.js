// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'
// Every example below is authored for this visualizer; none is copied from a problem statement.

// Fixed inputs for the requirement (edge-case) scenes. Each one is run through the real solver.
export const edgeExamples = {
  'edge-single-value': [7],
  'edge-empty-rejected': [],
  'edge-all-zeros': [0, 0, 0, 0],
  'edge-negative-prefix': [2, -5, 1, 4],
  'edge-return-to-zero': [3, -3, 3, -3],
  'edge-repeated-values': [5, 5, 5, 5],
  'edge-value-extremes': [1000, 1000, -1000, -1000, 1000],
  'edge-maximum-length': Array.from({ length: 200 }, () => 1000),
  'output-length': [4, 1, -2],
}

// Text narration for scenes that are not driven by a trace frame. Each has two to four full sentences.
const TEXT = {
  'input-output': 'The input is a JSON array of integers. The answer is a second array of the same length, where each position holds the sum of the input values from the start up to and including that position.',
  'expected-output': 'Position zero of the answer is the first input value by itself. Every later position adds its own input value to the position before it, so each answer covers everything up to that point.',
  'intuition-running-total': 'Reason: each answer is the previous answer plus the next value, so the previous answer already holds everything before it. Keep one running total that holds the answer so far. Then add the next value to it and record the result.',
  'intuition-reuse-previous': 'Reason: the previous answer already includes every earlier value, so none of those values needs to be added again. Each new position therefore costs a single addition, however far into the array it sits.',
  'intuition-one-pass': 'Reason: every answer depends only on values to its left, so a single left-to-right pass has all the information it needs. One loop finishes the whole answer without looking back at any earlier position.',
  'alt-recompute': 'Recompute every prefix: for each position, add up all the values from the start again. This takes about n squared over two additions, so it grows quickly, though it is the most direct version to read.',
  'alt-in-place': 'Overwrite the input: store each running sum into the input array itself. This needs no second array, but the caller’s values are lost, so the method only fits when the input may be changed.',
  'alt-recursive': 'Recurse on the prefix: the answer at position i is the answer at position i minus one plus the value there. The idea is clear on paper, but each level adds a stack frame, so n values need n levels of calls.',
  'choose-running-total': 'Choose one running total with one output array. The loop is a single pass, so the time is linear, and the input is left untouched. The output array is the answer the problem asks for, so no extra storage is wasted.',
}

// Each requirement scene states what the solver does with its fixed example.
const EDGE_TEXT = {
  'output-length': result => `The answer always has one entry for each input value, so this example gives ${JSON.stringify(result)}. Position i depends only on positions 0 through i of the input.`,
  'edge-single-value': result => `With one value, the only prefix is that value, so the loop runs once. This example gives ${JSON.stringify(result)}, the value itself.`,
  'edge-empty-rejected': () => 'An empty array has no positions, and the allowed size starts at one value. The parser rejects it before any step runs, so there is no answer to show.',
  'edge-all-zeros': result => `Zero adds nothing, so every prefix equals the total before it. The running total stays at zero, and this example gives ${JSON.stringify(result)}.`,
  'edge-negative-prefix': result => `A prefix can drop below zero when a negative value arrives. Later positive values lift it again, and this example gives ${JSON.stringify(result)}.`,
  'edge-return-to-zero': result => `A prefix can cancel exactly to zero and then grow again. Each position still records its own prefix, so this example gives ${JSON.stringify(result)}.`,
  'edge-repeated-values': result => `Equal values are not merged or skipped. Each position adds its own copy, so this example gives ${JSON.stringify(result)}.`,
  'edge-value-extremes': result => `The largest allowed magnitude is 1000 in either direction. The running total still tracks the whole prefix, and this example gives ${JSON.stringify(result)}.`,
  'edge-maximum-length': result => `At the longest allowed size of 200 values, the loop runs 200 times and the output holds 200 entries. The last entry is ${result.at(-1)}.`,
}

// Trace phase used for each implementation scene.
const PHASE_OF = {
  'impl-start': 'start',
  'impl-accumulate': 'accumulate',
  'impl-store': 'store',
  'impl-done': 'done',
}

// Beats for one scene. Implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: scene.title }]
  }
  if (EDGE_TEXT[scene.id]) {
    if (scene.id === 'edge-empty-rejected') return [{ title: scene.title, narration: EDGE_TEXT[scene.id]() }]
    const result = buildTrace(edgeExamples[scene.id]).result
    return [{ title: scene.title, narration: EDGE_TEXT[scene.id](result) }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
