// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None of them come from a problem statement.
export const edgeExamples = {
  single: [7],
  repeated: [3, 8, 3, 3],
  equal: [4, 4, 4],
  extremes: [-1000, 1000],
  zeroNegative: [0, -5, 0],
  longest: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
}

const fmt = values => `[${values.map(v => (v === null ? '_' : v)).join(',')}]`
const answerOf = nums => buildTrace({ nums }).result

const EDGE = {
  'edge-single': () => {
    const nums = edgeExamples.single
    const out = answerOf(nums)
    return `With one value, the source has one position and the answer has two. The value ${nums[0]} is written at position 0 and again at position 1. The answer is ${fmt(out)}.`
  },
  'edge-repeated': () => {
    const nums = edgeExamples.repeated
    const out = answerOf(nums)
    return `Repeated values are not merged. Each of the three 3s keeps its own position in both halves. The answer is ${fmt(out)}, with length ${out.length}.`
  },
  'edge-equal': () => {
    const nums = edgeExamples.equal
    const out = answerOf(nums)
    return `Equal values do not shorten the answer. Three 4s still produce six entries, because the length is always twice the input length. The answer is ${fmt(out)}.`
  },
  'edge-extremes': () => {
    const nums = edgeExamples.extremes
    const out = answerOf(nums)
    return `The smallest and largest allowed values are copied without change. Each value appears once in each half. The answer is ${fmt(out)}.`
  },
  'edge-order': () => {
    const nums = edgeExamples.repeated
    const out = answerOf(nums)
    return `The second copy starts right after the first, in the same order. Position 4 holds the value from position 0, and so on through the end. The answer is ${fmt(out)}.`
  },
  'edge-zero-negative': () => {
    const nums = edgeExamples.zeroNegative
    const out = answerOf(nums)
    return `Zero and negative numbers need no special handling; they are copied like any other value. The answer is ${fmt(out)}.`
  },
  'edge-longest': () => {
    const nums = edgeExamples.longest
    const out = answerOf(nums)
    return `The visualizer accepts at most 10 values, so this is the longest input it draws. The output has 20 entries, and the second half repeats the first. The answer is ${fmt(out)}.`
  },
  'edge-source-read-only': () => {
    const nums = edgeExamples.repeated
    answerOf(nums)
    return `The loop only reads nums and writes into ans. After the run, the source is still ${fmt(nums)}, unchanged.`
  },
}

const TEXT = {
  'input-output': () => 'The input is a JSON array of integers, with 1 to 10 values for this visualization. The output is a new array: the input followed by a second copy of the same values.',
  'expected-answer': () => {
    const nums = edgeExamples.repeated
    return `For the input ${fmt(nums)}, the expected answer is ${fmt(answerOf(nums))}. Its length is exactly twice the input length.`
  },
  'twin-positions': () => {
    const nums = edgeExamples.repeated
    return `Every source position i has a twin. The first copy holds nums[i] at position i, and the second copy holds the same value at its twin. For ${fmt(nums)}, position 0 has the twin at position 4.`
  },
  'offset-by-length': () => {
    const nums = edgeExamples.repeated
    return `The twin of position i is always i + n, where n = ${nums.length} is the input length. Because the offset is fixed, one loop can fill both halves together.`
  },
  'no-overwrite': () => 'Each write goes to a slot that no other write uses. The first half uses positions 0 to n-1 and the second half uses n to 2n-1, so no value is replaced.',
  'append-loop': () => 'Start with an empty answer and push every value once, then push every value again. This is simple and correct, and it does one pass per copy.',
  'modular-index': () => 'Build the answer with a loop of length 2n and read nums[k % n] for each k. This avoids writing two slots per step, at the cost of a modulo operation per position.',
  'spread-concat': () => 'Many languages can join an array to itself in one call. The idea is the same as the loop: the second copy is the first copy repeated. The visualization keeps the explicit loop so each write can be seen.',
  'chosen-strategy': () => 'Fill both halves in one loop over the input. Each position i is written twice, once at i and once at i + n, which is one pass with two writes per step.',
}

// Implementation beats come straight from the trace frames for the matching phase.
const PHASE_SCENES = new Set(['copy', 'done'])

export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  const write = EDGE[scene.id] ?? TEXT[scene.id]
  return [{ title: scene.title, narration: write ? write() : scene.title }]
}

function narrateFrame(step) {
  if (step.phase === 'done') {
    return `${step.message} The answer so far is ${fmt(step.ans)}. Returning it gives the required two-copy array.`
  }
  const second = step.message.startsWith('Write the same')
  const place = second
    ? 'This write fills the second copy of the value.'
    : 'This write fills the first copy; its twin stays empty until the next write.'
  return `${step.message} The answer so far is ${fmt(step.ans)}. ${place}`
}
