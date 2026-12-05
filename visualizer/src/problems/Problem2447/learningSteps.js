// Scene-to-frame mapping for the guided story. Pure JS, with no JSX, so the node test can import it directly.

// Six authored inputs for the edge-case scenes. They are written for this visualizer and are not taken from any problem statement.
export const edgeExamples = {
  single: { nums: [8], k: 8 },
  noMatch: { nums: [10, 15], k: 4 },
  allMatch: { nums: [2, 2, 2], k: 2 },
  lackingFactor: { nums: [3, 4, 8], k: 4 },
  coprime: { nums: [6, 5, 2], k: 1 },
  mixed: { nums: [9, 6, 3, 12], k: 3 },
}

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b))

// Brute force over every subarray. Used only to state the expected answer beside each example.
export function countMatches({ nums, k }) {
  let count = 0
  for (let i = 0; i < nums.length; i++) {
    for (let j = i; j < nums.length; j++) {
      let g = 0
      for (let x = i; x <= j; x++) g = gcd(g, nums[x])
      if (g === k) count++
    }
  }
  return count
}

// The gcd of nums[start..j] for each j, so the shrinking chain can be shown from one fixed start.
export function runningGcds(nums, start) {
  const chain = []
  let g = 0
  for (let j = start; j < nums.length; j++) {
    g = gcd(g, nums[j])
    chain.push({ end: j, value: nums[j], gcd: g })
  }
  return chain
}

const FRAME_FILTERS = {
  'choose-start': frame => frame.l >= 0 && frame.r === frame.l && (frame.phase === 'grow' || frame.phase === 'hit'),
  'extend-gcd': frame => frame.l >= 0 && frame.r > frame.l && (frame.phase === 'grow' || frame.phase === 'hit'),
  'stop-below-k': frame => frame.phase === 'stop',
  'return-count': frame => frame.phase === 'done',
}

const LEAD = {
  'choose-start': 'A new start index begins, and its running gcd is the first value alone. Every later subarray from this start builds on it.',
  'extend-gcd': 'The next value joins the subarray on the right. The running gcd is updated with that value.',
  'stop-below-k': 'The running gcd has fallen below k, so the inner loop breaks. Nothing longer from this start can reach k.',
  'return-count': 'Every start has been handled. The counted subarrays form the answer.',
}

const EMPTY_NOTE = {
  'stop-below-k': 'For this input no running gcd falls below k, so the stop branch never runs. Each inner loop continues to the end of the list.',
  'choose-start': 'This input has no start to choose, so the start step does not run.',
  'extend-gcd': 'This input has no subarray longer than one value that is still being extended, so this step does not run.',
  'return-count': 'The count is returned after the last start, so this step always runs once.',
}

const TEXT = {
  'input-output': 'The input is an object with an array of positive integers and a positive integer k. The output is how many contiguous subarrays have a greatest common divisor equal to k. The visualizer checks the input before any step runs.',
  'expected-answer': 'The answer depends only on the subarrays whose gcd equals k. Every other subarray contributes nothing to the total. For the current input, the expected count is shown below.',
  'gcd-rule': 'The gcd of a subarray is the largest integer that divides every value in it. A subarray counts only when that gcd equals k exactly. A gcd that is a multiple of k, or smaller than k, does not count.',
  'fixed-start-shrinks': 'Fix the first index of a subarray and extend it to the right. The running gcd can only stay the same or get smaller, because each new value adds a constraint. The chain below shows this for the first start.',
  'divisor-chain': 'Each new gcd divides the previous one, so the values form a chain of divisors. A divisor chain can only drop in size, never grow back. Once the chain passes below k, it never returns to k.',
  'stop-when-below-k': 'When the running gcd falls below k, every longer subarray from this start has a gcd that is also below k. The inner loop can therefore stop early for that start.',
  'recompute-every-subarray': 'The simplest method computes the gcd of every subarray from scratch. That is correct, but it repeats work that a running gcd could reuse. With n values, there are about n squared subarrays, each needing its own pass.',
  'extend-each-start': 'Keep one running gcd for each start and extend it one value at a time. This reuses the previous gcd, and the early stop skips subarrays that cannot match. It is the method this visualizer follows.',
  'sweep-gcd-counts': 'Another method tracks every distinct gcd that ends at the current index, with how many subarrays produce it. That can be faster when many gcds repeat. It needs more bookkeeping than the running-gcd method, so it is not chosen here.',
  'chosen-strategy': 'Extend each start while updating its running gcd, and stop when the gcd falls below k. This uses the divisor chain and the early stop directly. The loop is simple enough to read and check against the trace.',
  'edge-empty': 'The problem needs at least one value. An empty nums list is outside the domain, so the input check rejects it before any step runs. The trace therefore always starts from a non-empty list.',
}

const EDGE = {
  'edge-single-value': 'A single value forms exactly one subarray. Its gcd is the value itself, so it counts only when the value equals k. The rest of the algorithm has nothing to extend.',
  'edge-value-equals-k': 'When the lone value equals k, its one subarray has gcd k and counts once. The same example also shows that an equal value is not special beyond that single match.',
  'edge-no-match': 'No single value or pair here has a gcd of k. The answer is zero, and every running gcd is checked against k without any count being added. This shows that a zero answer is a valid result.',
  'edge-every-window-matches': 'When every value equals k, every subarray has gcd k. Each of the windows counts, so the total is the number of contiguous subarrays of the list.',
  'edge-lacking-factor': 'The first value is 3, below k = 4, so the subarray starting there stops at once. A later start at 4 still counts, which shows the stop only affects its own start.',
  'edge-coprime-one': 'Neighbouring values 6 and 5 have gcd 1, and k is 1, so the pair counts. Coprime neighbours can make the running gcd drop to exactly 1 even when each value alone is larger.',
  'edge-mixed-run': 'This mixed run has several starts that reach k = 3 at different lengths. Some starts count several subarrays, and the running gcd shows when each one stops matching.',
}

export const EDGE_EXAMPLE_IDS = {
  'edge-value-equals-k': 'single',
  'edge-no-match': 'noMatch',
  'edge-every-window-matches': 'allMatch',
  'edge-lacking-factor': 'lackingFactor',
  'edge-coprime-one': 'coprime',
  'edge-mixed-run': 'mixed',
  'edge-single-value': 'single',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    const steps = run.frames.filter(filter)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${LEAD[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: EMPTY_NOTE[scene.id] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
