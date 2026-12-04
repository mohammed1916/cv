// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Every example input here is authored for teaching; none is taken from a problem statement.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the scenes that show one edge case each. Each is also one of the picker examples in index.jsx.
export const edgeExamples = {
  'edge-all-zero': { nums: [0, 0, 0] },
  'edge-single-value': { nums: [7] },
  'edge-powers-share': { nums: [8, 8] },
  'edge-equal-values': { nums: [6, 6, 6, 6] },
  'edge-largest-decides': { nums: [1, 1, 1, 1, 1, 8] },
  'edge-mixed-bits': { nums: [3, 5, 1] },
}

const bin = value => value.toString(2)

// Totals come from the same trace the walkthrough uses, so the narration cannot drift from the answer.
function summary(nums) {
  const run = buildTrace({ nums })
  const last = run.frames.at(-1).snapshot
  return { total: last.total, doublings: last.doublings, result: run.result }
}

const EDGE_TEXT = {
  'edge-all-zero': (nums, s) => `Every element is zero, so no bit is set and no single increment is needed. The largest value is zero, which means no doubling is needed either. The answer is ${s.result}.`,
  'edge-single-value': (nums, s) => `The only element is ${nums[0]}, which is ${bin(nums[0])} in binary. It has ${s.total} set bits, so it needs ${s.total} single increments. Its binary form has ${bin(nums[0]).length} digits, so it needs ${s.doublings} doublings, and the answer is ${s.result}.`,
  'edge-powers-share': (nums, s) => `Both elements are 8, which is 1000 in binary with one set bit each. Doubling every element at once moves that bit left three times, so three doublings serve both elements together. Each element still needs its own increment, so the answer is ${s.total} increments plus ${s.doublings} doublings, which is ${s.result}.`,
  'edge-equal-values': (nums, s) => `Four copies of 6, which is 110 in binary with two set bits each, need their own increments, so the increments add up to ${s.total}. The largest value has three binary digits, so the shared doublings are ${s.doublings}. The answer is ${s.result}.`,
  'edge-largest-decides': (nums, s) => `Five elements are 1, each with one set bit, and the last element is 8, which is 1000 with one set bit. The increments add up to ${s.total}, one for each set bit. The largest value 8 has four binary digits, so ${s.doublings} doublings are needed, and the answer is ${s.result}.`,
  'edge-mixed-bits': (nums, s) => `The values 3, 5 and 1 are 11, 101 and 1 in binary, so their set bits add up to ${s.total}. The largest value 5 has three binary digits, so ${s.doublings} doublings are needed. The answer is ${s.total} plus ${s.doublings}, which is ${s.result}.`,
}

// Text for scenes that are not edge scenes or implementation scenes.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of nums, one value for each element of the target array, and each value is between 0 and 60. The array starts as all zeros, so the job is to find the fewest operations that build the target. The output is one number, the total count of operations.',
  'expected-answer': 'The answer is a single count of operations. Every operation is either an increment on one element or a doubling of every element at once. The walkthrough below shows the count for the current input.',
  'requirement-moves': 'An increment adds one to a single element, so it costs one step. A doubling multiplies every element by two in one step, no matter how many elements there are. These two moves are the only ways to change the array.',
  'requirement-bits': 'Increments are the only moves that put a new 1 bit into an element, and doublings only shift existing bits left. So each element needs exactly one increment for every set bit in its binary form. A value of 5 is 101, so it needs two increments.',
  'requirement-shared-doublings': 'A doubling applies to every element at once, so all elements shift left together. The largest value has the most binary digits, so it needs the most shifts. The number of doublings is therefore its bit length minus one.',
  'bits-are-steps': 'Write each target value in binary. Each set bit must be added by a single increment, because doubling never creates a new 1 bit. Counting the set bits across the array therefore counts the individual increments.',
  'max-sets-doublings': 'Doubling is the same as shifting every binary number one place to the left. The largest value needs the most shifts before it can appear, so its bit length minus one is the number of doublings. Smaller values fit inside those same shifts.',
  'doubling-shares-work': 'One doubling moves every element at once, so a doubling is paid for once and reused by the whole array. The doublings are a shared cost, not a cost per element. That is why the count depends only on the largest value.',
  'naive-increments': 'Increment each element one unit at a time and never double. The count is then the sum of the values, which is a valid plan but far more than the minimum. It shows why doublings are worth counting.',
  'reverse-halving': 'Work backwards from the target. If any value is odd, subtract one from each odd value and count those subtractions. When every value is even, halve them all and count one doubling, and stop when everything is zero. This reaches the same minimum but needs repeated passes over the array.',
  'per-element-doublings': 'Counting doublings separately for each element treats each one as if it could double on its own. That overcounts, because one doubling covers every element at once. It is the mistake to avoid.',
  'chosen-bits-and-max': 'Choose the set-bit count plus the bit length of the largest value minus one. It needs one pass over the values to count bits and one look at the largest value. The time is O(n log M) with O(1) extra space.',
}

// Implementation scenes take one beat per trace frame with the matching phase.
export const IMPLEMENTATION = {
  'impl-start': { phase: 'start', lead: 'Start with zero increments before reading any element.' },
  'impl-count-bits': { phase: 'bits', lead: 'Add the set bits of this element to the running total.' },
  'impl-doublings': { phase: 'doublings', lead: 'Take the bit length of the largest value and subtract one.' },
  'impl-finish': { phase: 'done', lead: 'Add the increments and the doublings to get the answer.' },
}

export function edgeNarration(id) {
  const { nums } = edgeExamples[id]
  return EDGE_TEXT[id](nums, summary(nums))
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION[id]) {
    if (!run) return []
    const { phase, lead } = IMPLEMENTATION[id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${lead} ${frame.message}`, step: frame }))
  }
  if (edgeExamples[id]) return [{ title: scene.title, narration: edgeNarration(id) }]
  if (SCENE_TEXT[id]) return [{ title: scene.title, narration: SCENE_TEXT[id] }]
  return []
}
