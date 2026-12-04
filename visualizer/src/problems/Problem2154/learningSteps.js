// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  absentStart: { nums: [5, 2], original: 4 },
  singleFound: { nums: [1], original: 1 },
  duplicates: { nums: [2, 2, 4], original: 2 },
  gap: { nums: [3, 6, 40], original: 3 },
  longChain: { nums: [1, 2, 4, 8, 16, 32, 64, 999], original: 1 },
  largeFinal: { nums: [500, 1000], original: 500 },
}

const EDGE_EXAMPLE = {
  'edge-original-absent': 'absentStart',
  'edge-single-value': 'singleFound',
  'edge-duplicates': 'duplicates',
  'edge-gap-in-chain': 'gap',
  'edge-unused-values': 'longChain',
  'edge-long-chain': 'longChain',
  'edge-final-above-1000': 'largeFinal',
  'edge-maximum-bounds': 'largeFinal',
}

const TEXT = {
  'input-output': 'The input is an array of integers and a starting value called original. The output is one integer: the final value after the doubling process. Every value is from 1 to 1000.',
  'expected-answer': 'The answer is the first value in the chain that is missing from the array. Only the starting value and the doublings matter, so the answer is determined by the set of present values alone.',
  'doubling-rule': 'While the current value appears in the array, double it. The first value that does not appear is the answer. Each doubling only depends on whether the current value is present.',
  'edge-original-absent': 'If the starting value is not in the array, the loop never runs and the answer is the starting value itself. The array is checked once and nothing is doubled.',
  'edge-single-value': 'A one-element array can still start a chain. Here the single value is the starting value, so it is doubled once and the next value is absent.',
  'edge-duplicates': 'Repeated values in the array do not change the chain. The set keeps one copy of each value, so membership is the only thing that matters.',
  'edge-gap-in-chain': 'A chain stops at the first gap. Here 3 and 6 are present, but 12 is missing, so the chain ends there even though later values exist.',
  'edge-unused-values': 'Values that the chain never reaches have no effect. A large value that is not a doubling of the current value is ignored by the loop.',
  'edge-long-chain': 'A chain can contain many doublings, one for each present value in sequence. The loop is still a single pass over the chain, with one lookup per step.',
  'edge-final-above-1000': 'The final value can be larger than every value in the array, and even larger than 1000. The last doubling is not checked against the array, because it is the missing value.',
  'edge-maximum-bounds': 'Every input value stays between 1 and 1000, but the answer is not limited to that range. The same rule applies at the largest allowed values.',
  'membership-lookup': 'The array is used only to ask whether a value is present. Order and position do not matter, so a set is the natural structure for the lookups.',
  'doubling-chain': 'Each step moves from a value to its double, so the values form a chain: start, double, double again. The chain continues while the next value is present.',
  'stop-at-gap': 'The first missing value in the chain is the end of the process. Any later value that happens to be present is never reached.',
  'linear-scan': 'Scanning the whole array for each step is correct. It costs time proportional to the array length for every doubling, so long chains repeat the scan many times.',
  'sorted-search': 'Sorting the array allows a binary search for each doubling. That is correct, but the sort adds a step before any doubling and each lookup still takes logarithmic time.',
  'hash-set': 'A hash set answers membership in about one step. Building it costs one pass over the array, and each doubling is then a single lookup.',
  'chosen-strategy': 'Build a set of the values once, then double while the current value is in the set. Each doubling needs one lookup, so the whole run is linear in the array length plus the number of doublings.',
}

const PHASE_SENTENCE = {
  start: 'Duplicates collapse into one set entry, so the set keeps one copy of each value.',
  found: 'The doubled value replaces the current value, and the membership check repeats on the new value.',
  missing: 'Once the current value is absent, no later value can be reached through the doublings.',
  done: 'The returned value is the first doubling that the set does not contain.',
}

const IMPLEMENTATION = {
  'build-set': { phase: 'start', empty: 'The set is built from the array before the loop starts.' },
  'double-found': { phase: 'found', empty: 'No value is present for the starting value, so the loop never doubles.' },
  'stop-missing': { phase: 'missing', empty: 'The loop stops at the starting value, which is missing from the array.' },
  'result': { phase: 'done', empty: 'The result is the starting value, because no doubling happened.' },
}

// One beat per trace frame for the implementation scenes; a text beat for the rest.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    if (!run) return []
    const steps = run.frames.filter(frame => (frame.kind ?? frame.phase) === implementation.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_SENTENCE[implementation.phase]}`, step }))
    return [{ title: scene.title, narration: implementation.empty }]
  }
  if (EDGE_EXAMPLE[scene.id]) {
    const example = edgeExamples[EDGE_EXAMPLE[scene.id]]
    const { result } = buildTrace(example)
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this example the final value is ${result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
