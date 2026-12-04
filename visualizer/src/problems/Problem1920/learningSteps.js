// Scene-to-frame mapping for the guided story. Pure JavaScript (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored inputs for the edge-case scenes. They are not taken from any problem statement.
export const edgeExamples = {
  identity: [0, 1, 2, 3],
  singleton: [0],
  swapPair: [1, 0],
  threeCycle: [1, 2, 0],
  fixedBesideSwap: [2, 1, 0],
  reverse: [3, 2, 1, 0],
}

export const answerOf = nums => buildTrace({ nums }).result
const show = value => JSON.stringify(value)

// Each edge-case scene: the example it shows (if any) and the narration built from that example's real answer.
export const EDGE_SCENES = {
  'edge-identity': {
    example: 'identity',
    text: (nums, ans) => `Identity order means every position points to itself. So nums[nums[i]] is the same as nums[i] for every i. For ${show(nums)} the answer is ${show(ans)}, the same array.`,
  },
  'edge-singleton': {
    example: 'singleton',
    text: (nums, ans) => `A single value is the only permutation of length one. Position 0 points to position 0 and reads its own value. The answer is ${show(ans)}.`,
  },
  'edge-swap-pair': {
    example: 'swapPair',
    text: (nums, ans) => `Two values that point at each other undo one another. For ${show(nums)}, position 0 reads nums[${nums[0]}] = ${ans[0]}. The answer is ${show(ans)}.`,
  },
  'edge-three-cycle': {
    example: 'threeCycle',
    text: (nums, ans) => `The positions form one loop of length three. For ${show(nums)}, position 0 reads nums[${nums[0]}] = ${ans[0]}, and the loop continues from there. The answer is ${show(ans)}.`,
  },
  'edge-fixed-beside-swap': {
    example: 'fixedBesideSwap',
    text: (nums, ans) => `A position that points to itself stays fixed while its neighbours swap. For ${show(nums)}, position 1 keeps nums[1] = ${ans[1]}. The answer is ${show(ans)}.`,
  },
  'edge-reverse': {
    example: 'reverse',
    text: (nums, ans) => `Reversing the order is its own inverse, so composing it with itself gives back the starting order. For ${show(nums)} the answer is ${show(ans)}.`,
  },
  'edge-size-limit': {
    example: null,
    text: () => 'The visualization accepts 1 to 12 values so each lookup stays on screen. The method itself is linear in the number of values. Larger inputs use the same steps.',
  },
  'edge-invalid-input': {
    example: null,
    text: () => 'Values must be distinct and lie between 0 and length minus 1. An input such as [0,0,1] is rejected before any lookup runs. So no address can fall outside the array.',
  },
}

const TEXT = {
  'input-output': nums => `The input is a permutation: distinct values from 0 to length minus 1, given as JSON. The output is an array of the same length. For the current input ${show(nums)}, we need one answer per position.`,
  'expected-answer': (nums, ans) => `For the current input ${show(nums)}, the answer is ${show(ans)}. Each entry is the input value at the address named by its position. The result is never written back into the input.`,
  'intuition-address': () => 'Each input value is a position number, so it can be used as an address into the same array. Reading the array at that address gives a second value. Two lookups in a row are all the problem needs.',
  'intuition-original': () => 'Each answer entry depends on the original permutation, not on earlier answers. Writing into a new array keeps every read honest. Nothing is overwritten while it is still needed.',
  'intuition-compose': () => 'The answer is the permutation applied to itself, which is the same as composing it with itself. Because the input is a permutation, every address lands inside the array. That is why no bounds check is needed.',
  'alt-in-place': () => 'One can pack the old and new value into the same slot with arithmetic modulo the length. This saves the second array. The encoding is harder to read, so it is a trade of clarity for memory.',
  'alt-cycle-walk': () => 'Follow each loop of positions once and fill its answers as you go, marking visited positions. This also runs in linear time. It needs more bookkeeping than the direct method.',
  'alt-copy': () => 'Copy the input first, then index the copy. The result is correct. It makes an extra array that the direct method never needs.',
  'chosen-direct': () => 'The direct method reads the original array and writes into a new array. Each position costs one read and one write. The whole run is therefore linear in the number of values.',
}

const lookupBeat = (frame) => ({
  title: `Position ${frame.i}`,
  narration: `Position ${frame.i} holds the input value ${frame.target}, so that value is used as an address. The entry at that address is nums[${frame.target}] = ${frame.ans[frame.i]}. That value is written to ans[${frame.i}], and no other position is changed.`,
  step: frame,
})

const doneBeat = (frame) => ({
  title: 'Result',
  narration: `Every one of the ${frame.ans.length} positions has been filled. The answer array is ${show(frame.ans)}. Return it as the result.`,
  step: frame,
})

// Implementation scenes take one beat per trace frame with the matching phase; text scenes take one beat.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'lookup' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(frame => (frame.phase === 'lookup' ? lookupBeat(frame) : doneBeat(frame)))
  }
  const nums = run?.input.nums ?? edgeExamples.threeCycle
  const ans = answerOf(nums)
  const edge = EDGE_SCENES[scene.id]
  if (edge) {
    const example = edge.example ? edgeExamples[edge.example] : null
    const text = example ? edge.text(example, answerOf(example)) : edge.text()
    return [{ title: scene.title, narration: text }]
  }
  const text = TEXT[scene.id]
  return [{ title: scene.title, narration: text ? text(nums, ans) : scene.title }]
}
