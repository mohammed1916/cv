// Pure guided-story logic for 1720. No JSX here: the picture lives in LearningScenes.jsx.
import { examples } from './algorithm.js'

const inputFor = label => {
  const found = examples.find(example => example.label === label)
  if (!found) throw new Error(`1720 example missing: ${label}`)
  return found.input
}

// Each edge scene uses one of the six authored examples, so no input is repeated.
export const EDGE_INPUTS = {
  'edge-single-pair': inputFor('Single step'),
  'edge-zero-encoded': inputFor('Zero values'),
  'edge-first-zero': inputFor('Single value'),
  'edge-max-values': inputFor('Largest values'),
  'edge-long-run': inputFor('Long run: 20 values'),
}

// Narration for scenes that are not driven by trace frames. Each beat is two to four sentences.
export const SCENE_NARRATION = {
  'input-output': [
    'The input gives an encoded array of n values and one first value.',
    'The output is the original array, which has n + 1 values, because each encoded value sits between two neighbours.',
    'The first output value is the given first value.',
  ].join(' '),
  'expected-result': [
    'For encoded [5, 2, 7] and first 4, the output is [4, 1, 3, 4].',
    'Each encoded value is the XOR of its two neighbours in that output: 4 XOR 1 = 5, 1 XOR 3 = 2, and 3 XOR 4 = 7.',
    'Only one array fits, because the first value is fixed.',
  ].join(' '),
  'req-length': 'The output always has one more value than the encoded array. Encoded value i links output positions i and i + 1. Counting the links tells you the output size.',
  'req-first': 'The first output value is supplied directly and is never derived. Every later value must be computed from it. The whole answer depends on that one number and the encoded list.',
  'req-pair': 'Each encoded value is an XOR of two neighbours, so it relates exactly one adjacent pair. Reading the encoded list from left to right gives the links in order. No position is skipped.',
  'req-unique': 'The first value is fixed and each link determines the next value, so there is only one possible answer. There is no branching to try. The rebuild must reproduce that single answer.',
  'req-range': 'Every input value is between 0 and 100000, below 2 to the power 17. XOR of two such values stays below 131072, so every output value stays an exact small integer.',
  'edge-single-pair': 'One encoded value means exactly one link, so the output has two values. For encoded [6] with first 1, the output is [1, 7], since 1 XOR 6 = 7. This is the smallest case the loop must handle.',
  'edge-zero-encoded': 'An encoded value of 0 means the two neighbours are equal, because x XOR x = 0. With first 0 and encoded [0, 0], the output is [0, 0, 0]. The same rule handles repeats without a special case.',
  'edge-first-zero': 'When the first value is 0, the first XOR gives the encoded value itself, since 0 XOR e = e. For encoded [3] with first 0, the output is [0, 3]. A zero start needs no special handling.',
  'edge-max-values': 'Every value here is at the upper limit of 100000. Each step is still one XOR, so the same loop works. For encoded [100000, 100000, 100000] with first 100000, the output is [100000, 0, 100000, 0].',
  'edge-long-run': 'A run of 20 encoded values checks that the loop keeps every earlier value in place. Each new element depends only on the element just before it. A slip in the update would spoil every later value.',
  'xor-cancel': 'XOR with the same value twice returns the original value, because a XOR a = 0 and 0 XOR b = b. This is why an encoded value can be undone. Knowing one neighbour recovers the other.',
  'undo-step': 'From encoded[i] = arr[i] XOR arr[i + 1], XOR both sides with arr[i] to get arr[i + 1] = arr[i] XOR encoded[i]. One XOR per link is enough. Start from first and repeat.',
  'one-pass': 'Each value depends only on the value before it, so one left-to-right pass rebuilds everything. Keep the last value and push the next one. No value is revisited.',
  'alt-recompute': 'A slower route rebuilds each arr[i] from scratch by XORing first with every earlier encoded value. Each value costs a loop over the earlier encoded list. That is O(n^2) time: correct, but it repeats work.',
  'alt-prefix-xor': 'A prefix XOR also works: arr[i] = first XOR (encoded[0] XOR ... XOR encoded[i - 1]). Keeping one running prefix makes each value O(1), so the pass is O(n). It uses the same identity in a different order.',
  'alt-chain': 'The chained update keeps only the previous value and applies one XOR per link. It is O(n) time and O(n) space for the output, with no repeated work. This is the approach the visualizer follows.',
  'chosen-chain': 'Choose the chained update. It is the simplest correct method: one pass with one XOR per output value. The walkthrough follows exactly this rule.',
}

// Implementation scenes map to one trace phase each.
export const IMPLEMENTATION_PHASES = {
  'impl-start': { phase: 'start', line: 'Set arr to the given first value before the loop starts.' },
  'impl-step': { phase: 'step', line: 'Read encoded[i], XOR it with the previous value, and append the result.' },
  'impl-done': { phase: 'done', line: 'Every output value is now in place, and the array has one more value than the encoded list.' },
}

export function edgeInput(sceneId) {
  return EDGE_INPUTS[sceneId] ?? null
}

// Beats for one scene. Implementation scenes filter the trace frames of their own phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const implementation = IMPLEMENTATION_PHASES[scene.id]
  if (implementation) {
    return run.frames
      .filter(frame => frame.phase === implementation.phase)
      .map(step => ({ title: scene.title, narration: `${implementation.line} ${step.message}`, step }))
  }
  const text = SCENE_NARRATION[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
