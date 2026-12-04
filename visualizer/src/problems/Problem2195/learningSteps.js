// Scene-to-beat mapping for the guided story. Pure JS, no JSX, so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  gapFill: { nums: [5, 6, 8], k: 2 },
  prefix: { nums: [1, 2, 3], k: 2 },
  repeated: { nums: [4, 4, 4, 9], k: 3 },
  single: { nums: [7], k: 3 },
  split: { nums: [2, 4], k: 3 },
  tail: { nums: [3, 4, 5], k: 4 },
}

// Which authored example each edge-case scene uses.
const EDGE_EXAMPLE = {
  'edge-before-smallest': 'gapFill',
  'edge-prefix': 'prefix',
  'edge-repeated': 'repeated',
  'edge-single-value': 'single',
  'edge-split-gap': 'split',
  'edge-tail-after-max': 'tail',
  'edge-partial-gap': 'gapFill',
  'edge-first-value-one': 'prefix',
}

// Maps each implementation scene to the trace phase whose frames it draws.
const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-gap': 'gap',
  'impl-tail': 'tail',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON object with a nums array and an integer k. The output is the minimal sum of the k integers appended to nums. Each appended integer must be positive and absent from nums.',
  'expected-answer': 'The answer is a single number, the total of the k appended integers. For the current input, the trace below ends with that total.',
  'append-rule': 'Every appended integer must be positive and must not already appear in nums. The k integers must also be distinct from each other, so each one can be used once. Smaller integers always add a smaller sum, so the cheapest choice uses the smallest free values.',
  'cheap-first': 'The cheapest free integers are the smallest positive values not in nums. Taking a larger free value when a smaller one is free can only raise the total. So the choice always starts from one and moves upward.',
  'gap-runs': 'Sorted distinct values split the positive integers into gaps. Each gap is a run of consecutive free integers between two existing values. The run before the first value starts at one.',
  'sum-run': 'A run of consecutive integers from a to b has a known sum: the count times the average of its ends. So a whole run can be added in one step without listing each member.',
  'scan-upward': 'One simple method tries 1, 2, 3, and so on, skipping any value already in nums, until k values are collected. It is correct, but it can walk far past the largest value when k is large.',
  'count-missing': 'Sorting nums lets a binary search count how many positive integers up to x are missing. That count decides how far the appended run must reach. It is correct, but it adds a search on top of the sum.',
  'gap-walk': 'Walk the sorted distinct values once, filling each gap from the left until k integers are placed. Each gap is summed in one formula, and the tail after the largest value is summed the same way.',
  'chosen-strategy': 'Sort the distinct values, then walk the gaps from the left. Each gap contributes a run that is summed in one formula, and the tail finishes the remaining count.',
  walkthrough: 'This scene replays the full trace for the current input. Each beat shows one operation on the gaps, the remaining count and the running total.',
}

const EDGE = {
  'edge-before-smallest': 'The first missing positive integers lie before the smallest existing value, so the gap before that value is used first. Only as many as needed are taken from that gap.',
  'edge-prefix': 'If the existing values start with a consecutive run from one, there is no gap at the front. The appended integers must start after that run, so the tail begins later.',
  'edge-repeated': 'Repeated existing values block only one positive integer each. Distinct values are what matter, so duplicates are removed before the walk.',
  'edge-single-value': 'With one existing value, there are at most two gaps: the run before it and the tail after it. The algorithm handles both with the same steps.',
  'edge-split-gap': 'A gap may be only partly used. Here the first gap gives one integer, the next gap gives one more, and the tail gives the last one.',
  'edge-tail-after-max': 'When every gap is used up and k is still not met, the remaining integers come right after the largest existing value. They form one more run.',
  'edge-partial-gap': 'When k is smaller than the first gap, the walk stops inside that gap. The unused members of the gap are never added.',
  'edge-first-value-one': 'When the smallest existing value is one, the front gap is empty. The walk moves past it without adding anything.',
}

function edgeNarration(id) {
  const example = edgeExamples[EDGE_EXAMPLE[id]]
  const { result } = buildTrace(example)
  return `${EDGE[id]} For nums ${JSON.stringify(example.nums)} with k = ${example.k}, the minimal sum is ${result}.`
}

// Implementation scenes draw one beat per matching trace frame; walkthrough draws every frame.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASE[scene.id] || scene.phase) {
    const phase = IMPLEMENTATION_PHASE[scene.id] ?? scene.phase
    const frames = run?.frames ?? []
    const steps = frames.filter(frame => (frame.kind ?? frame.phase) === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: `No ${phase} frame occurs for this input, so this scene has no operation to show.` }]
  }
  if (scene.source === 'algorithm-trace' || scene.id === 'walkthrough') {
    const frames = run?.frames ?? []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: TEXT.walkthrough }]
  }
  if (EDGE_EXAMPLE[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
