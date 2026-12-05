// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored teaching inputs for the edge-case and reasoning scenes. None is copied from a problem statement.
export const edgeExamples = {
  zeroFactor: { nums: [0, 6, 6], k: 2 },
  noIncrements: { nums: [3, 8], k: 0 },
  singleton: { nums: [7], k: 5 },
  equalValues: { nums: [4, 4, 4], k: 4 },
  smallestTie: { nums: [2, 2, 9], k: 1 },
  unsortedLarge: { nums: [9, 1, 5, 3], k: 20 },
}

const PHASE_BY_SCENE = {
  'trace-setup': 'setup',
  'trace-increment': 'increment',
  'trace-sift': 'sift',
  'trace-done': 'done',
}

const PHASE_NOTE = {
  setup: 'Sorting puts the smallest value at index 0, where every increment lands.',
  increment: 'Each operation adds one to the smallest value, because a small value gains the most from one more unit.',
  sift: 'The raised value may now be larger than its right neighbour, so it swaps right until the order is restored.',
  done: 'The product is taken over every value, reducing modulo 1000000007 as it goes.',
}

const finalValues = trace => trace.frames[trace.frames.length - 1].heap.join(', ')
const sortedStart = trace => trace.frames[0].heap.join(', ')

// Narration for each text scene. Values are computed from the authored examples, so the words match the trace.
const EDGE = {
  'edge-zero-factor': ['zeroFactor', (t, ex) => `A zero makes the whole product zero, so increments must reach it first. Here each of the ${ex.k} increments lifts the 0 by one while the other values stay put. After ${ex.k} increments the values are ${finalValues(t)} and the product is ${t.result}.`],
  'edge-no-increments': ['noIncrements', (t) => `With k = 0 nothing is spent, so the product is just the product of the original values. The sort still runs, but no increment or reorder follows. The answer for this input is ${t.result}.`],
  'edge-singleton': ['singleton', (t, ex) => `A single value has no neighbour, so every increment lands on it. Starting from ${ex.nums[0]}, the ${ex.k} increments give ${finalValues(t)}. The product is that one value, which is ${t.result}.`],
  'edge-all-equal': ['equalValues', (t, ex) => `Equal values tie for the smallest, so each increment goes to whichever one is at the front. A raised value sifts past its equal neighbours and the increments end up spread across all three. After ${ex.k} increments the values are ${finalValues(t)} and the product is ${t.result}.`],
  'edge-smallest-tie': ['smallestTie', (t) => `Two values tie for the smallest, and the increment goes to the first of them. The raised value is now larger than its tied neighbour, so it sifts past it. The final values are ${finalValues(t)} and the product is ${t.result}.`],
  'edge-unsorted-input': ['unsortedLarge', (t) => `The input order does not matter, because the sort puts the smallest value first. Before any increment the sorted values are ${sortedStart(t)}. The rest of the run follows the same rule as any other input.`],
  'edge-modulus': ['unsortedLarge', (t) => `The product can grow far past any normal number, so each multiplication is reduced modulo 1000000007. Here the reduced product is ${t.result}. The reduction changes only the final number, not the choice of increments.`],
  'edge-large-k': ['unsortedLarge', (t, ex) => `With k up to 20, the raise and sift loop repeats many times. Each pass still targets the current smallest value, so the values stay close together. After ${ex.k} increments the values are ${finalValues(t)}.`],
}

const TEXT = {
  'problem-input-output': 'The input is an object with nums, an array of non-negative integers, and k, the number of increments. The output is the product of all values modulo 1000000007 after exactly k increments are spent. Each increment adds one to a single chosen value.',
  'problem-expected-answer': 'The answer depends only on the final values after the increments. For the current run, the product is the expected answer shown below. Checking the trace against it confirms the steps.',
  'requirement-exact-k': 'Exactly k increments must be spent, each adding one to one chosen value. Spending fewer than k is not allowed, so the answer always comes after all k units. The only decision is where each unit goes.',
  'intuition-product-gain': 'Adding one to a value multiplies the product by (value + 1) / value, so a small value gains the most. That is why the smallest value is the best target for each increment. The gain shrinks as the value grows.',
  'intuition-sorted-front': 'Keeping the values sorted means the smallest one is always at index 0, so finding the target costs nothing. Only that value changes on each operation. The rest of the array stays in order except for the raised value.',
  'intuition-sift': 'A raised value can now be bigger than its right neighbour, which breaks the order. Swapping it right one neighbour at a time restores the order in a few steps. The loop stops as soon as the value is no larger than the next one.',
  'alt-try-all': 'One option is to try every way to split the k increments among the values. It is correct, but the number of splits grows very quickly. It is useful only as a check on tiny inputs.',
  'alt-round-robin': 'Another option spreads the increments evenly, one to each value in turn. This ignores that a small value gains more from each increment. It can give a smaller product than the greedy choice.',
  'alt-min-heap': 'A real min-heap finds the smallest value in logarithmic time and reinserts it after each increment. The total work is O((n + k) log n). The visualization uses the sorted array instead because its order is easier to see.',
  'selection-chosen-strategy': 'Choose the greedy rule: each of the k increments goes to the current smallest value. The sorted array stands in for the min-heap so every step is visible. The visual inputs are small, so the O(k n) cost here is fine.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'walkthrough' || scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: `${PHASE_NOTE[step.phase] ?? ''} ${step.message} Increments left: ${step.left}.`.trim(), step }))
  }
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_NOTE[phase]} ${step.message} Increments left: ${step.left}.`, step }))
    const why = phase === 'sift'
      ? 'No raised value ends up out of order in this input, so no swap is needed.'
      : `No ${phase} step runs when k is ${run.input.k}.`
    return [{ title: scene.title, narration: `${why} The scene still shows where this step sits in the method.` }]
  }
  if (EDGE[scene.id]) {
    const [key, narrate] = EDGE[scene.id]
    const example = edgeExamples[key]
    return [{ title: scene.title, narration: narrate(buildTrace(example), example) }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
