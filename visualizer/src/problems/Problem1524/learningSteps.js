// Pure narration for the guided story. Every beat is computed from the same trace the walkthrough plays.
import { buildTrace } from './algorithm.js'

// Authored edge inputs, one per edge scene. Each is a small row that shows one boundary of the rule.
export const EDGE_EXAMPLES = {
  'edge-all-even': [6, 8, 10],
  'edge-all-odd': [3, 5, 7],
  'edge-single-value': [11],
  'edge-value-limit': [100, 99],
  'edge-one-odd-among-evens': [10, 20, 7, 40],
}

// Maps implementation scenes to the trace phase whose frames they replay.
const PHASE_SCENES = {
  'impl-start': 'start',
  'impl-parity': 'parity',
  'impl-count': 'count',
  'impl-record': 'record',
  'impl-done': 'done',
}

const answerFor = arr => buildTrace({ arr }).result
const listOf = arr => arr.join(', ')

function narrateFrame(step) {
  const s = step.snapshot
  switch (step.phase) {
    case 'start':
      return 'Before any value, the empty prefix has sum 0, which is even. So the even counter starts at 1 and the odd counter at 0. The running total starts at 0.'
    case 'parity':
      return `Value ${s.index + 1} is ${s.value}. Adding it updates the running parity to ${s.parity ? 'odd' : 'even'}. That single bit is all the next count needs.`
    case 'count': {
      const kind = s.parity ? 'odd' : 'even'
      const other = s.parity ? 'even' : 'odd'
      return `The prefix is ${kind}, so each earlier ${other} prefix forms an odd-sum subarray that ends at value ${s.index + 1}. That adds ${s.added} to the total, which is now ${s.total}. The counters still hold only the earlier prefixes at this point.`
    }
    case 'record':
      return `Store this ${s.parity ? 'odd' : 'even'} prefix in its counter. The counters now hold ${s.even} even and ${s.odd} odd prefixes. The next value will pair with these.`
    case 'done':
      return `All values are processed. The total ${s.total} is the answer, already reduced modulo 1000000007. The visualizer reports this number as the result.`
    default:
      return step.message ?? ''
  }
}

const SCENE_TEXT = {
  'problem-input': run => `The input is a JSON array of positive integers from 1 to 100. The visualizer caps the array length to keep the trace readable. This run has ${run.input.arr.length} values: ${listOf(run.input.arr)}.`,
  'problem-output': run => `The answer is the number of contiguous, non-empty subarrays whose sum is odd. The answer is reported modulo 1000000007. For this run the result is ${run.result}.`,
  'req-input': () => 'Each value is an integer from 1 to 100, so no value is zero or negative. The only thing that matters about a value is whether it is odd or even. Every later step depends on that parity.',
  'req-subarray': () => 'A subarray is a block of consecutive values and must hold at least one value. Choosing a start and an end position picks exactly one subarray. Counting subarrays means counting these start and end pairs.',
  'req-modulo': () => 'The number of subarrays grows roughly with the square of the length, so the total can become large. The answer is reported modulo 1000000007. The running total is reduced each time it grows.',
  'edge-all-even': () => {
    const a = EDGE_EXAMPLES['edge-all-even']
    return `Take ${listOf(a)}, where every value is even. Every prefix sum is even, so no subarray can have an odd sum. The answer is ${answerFor(a)}, and the odd counter stays at zero the whole time.`
  },
  'edge-all-odd': () => {
    const a = EDGE_EXAMPLES['edge-all-odd']
    return `Take ${listOf(a)}, where every value is odd. The prefix parity alternates, so odd and even prefixes both appear. The answer is ${answerFor(a)}, which counts the three single values and the full row.`
  },
  'edge-single-value': () => {
    const a = EDGE_EXAMPLES['edge-single-value']
    return `Take the single value ${listOf(a)}. The only subarray is the value itself, and it is odd. The answer is ${answerFor(a)}, and the empty prefix alone supplies the one even partner.`
  },
  'edge-value-limit': () => {
    const a = EDGE_EXAMPLES['edge-value-limit']
    return `Take ${listOf(a)}, using the largest value 100 and the odd value 99. The subarray [100] is even, [99] is odd, and the whole row sums to 199, which is odd. The answer is ${answerFor(a)}.`
  },
  'edge-one-odd-among-evens': () => {
    const a = EDGE_EXAMPLES['edge-one-odd-among-evens']
    return `Take ${listOf(a)}: one odd value sits among even ones. Only subarrays that contain the 7 have an odd sum. There are 3 possible starts at or before it and 2 possible ends at or after it, so the answer is ${answerFor(a)}.`
  },
  'intuition-prefix': () => 'Walk through the row with a running sum. Each prefix sum is either odd or even, and that is all the method tracks. The empty prefix before the first value counts as even.',
  'intuition-pair': () => 'A subarray is the gap between two prefixes, and its sum is the difference of their sums. The difference is odd exactly when the two prefixes have different parity. So each odd-sum subarray pairs one even prefix with one odd prefix.',
  'intuition-count': run => `When a new prefix is odd, every earlier even prefix closes an odd-sum subarray ending here. When it is even, every earlier odd prefix does the same. For ${listOf(run.input.arr)} this gives a total of ${run.result}.`,
  'alt-brute-force': () => 'Try every start and end position and add up each subarray. That is n(n+1)/2 subarrays, and each sum can take up to n steps to compute. It is correct, but the work grows quickly for long rows.',
  'alt-prefix-pairs': () => 'Store the parity of every prefix in a list, then compare every pair. A pair with different parities gives one odd-sum subarray. The comparisons still take O(n squared) time for n values.',
  'alt-parity-counts': () => 'Keep only how many even and how many odd prefixes have appeared so far. Each new value updates one parity and adds one counter to the total. Two counters are enough, so the time is O(n) and the extra space is constant.',
  'selection-chosen': () => 'Choose the two-counter approach. It makes one pass over the row and needs no stored list of prefixes. Only the counts matter for the total, so the pair list is not needed.',
}

function plainBeats(scene, run) {
  const text = SCENE_TEXT[scene.id]
  if (!text) return [{ title: scene.title, narration: scene.title }]
  return [{ title: scene.title, narration: text(run) }]
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    return run.frames
      .filter(step => step.phase === phase)
      .map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  return plainBeats(scene, run)
}
