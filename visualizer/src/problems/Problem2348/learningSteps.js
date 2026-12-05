// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [0],
  nonZeroSingle: [-3],
  allZeros: [0, 0, 0, 0],
  noZeros: [2, -1, 3],
  broken: [0, 0, 1, 0, -2, 0],
  negative: [-1, 0, 0, -2],
}

// Each zero-only run of length k contributes 1 + 2 + ... + k subarrays. The run-length pass gives the same total.
export function zeroRuns(nums) {
  const runs = []
  let start = -1
  for (let i = 0; i <= nums.length; i++) {
    const zero = i < nums.length && nums[i] === 0
    if (zero && start < 0) start = i
    if (!zero && start >= 0) {
      const length = i - start
      runs.push({ start, length, contribution: (length * (length + 1)) / 2 })
      start = -1
    }
  }
  return runs
}

export function countZeroFilled(nums) {
  let run = 0
  let count = 0
  for (const x of nums) {
    run = x === 0 ? run + 1 : 0
    count += run
  }
  return count
}

// Scene ids for the requirement edge cases, each tied to one authored example and its teaching sentence.
const EDGE = {
  'edge-single-zero': { example: 'single', narration: 'A one-element array holding a zero has exactly one zero-only subarray, the element itself. The count is one. A lone zero must not be skipped.' },
  'edge-single-nonzero': { example: 'nonZeroSingle', narration: 'A one-element array holding a non-zero value has no zero-only subarray. The count is zero. A negative value is treated exactly the same way as a positive one.' },
  'edge-all-zeros': { example: 'allZeros', narration: 'Four zeros in a row give 1 + 2 + 3 + 4 = 10 subarrays. Every run contributes its triangular total, so the whole run is counted at once.' },
  'edge-no-zeros': { example: 'noZeros', narration: 'Without any zero no subarray can qualify, so the answer is zero. The running total never rises above zero. The solution must return that answer without a special case.' },
  'edge-broken-run': { example: 'broken', narration: 'In this array the zeros form three runs, split by the values 1 and -2. The first run of two gives 3, and each lone zero gives 1. The total is 5, because a non-zero value starts a fresh count.' },
  'edge-negative-values': { example: 'negative', narration: 'Negative numbers are not zero, so they never belong to a zero-only subarray. In this array only the two middle zeros count, giving 1 + 2 = 3. Each value must be compared with zero exactly.' },
  'edge-long-run': { example: 'allZeros', narration: 'A long run is the same idea as a short one, only longer. Each zero adds one more subarray than the zero before it. The growth happens one step at a time.' },
  'edge-zero-boundaries': { example: 'broken', narration: 'Zeros at the start and the end of the array count the same way as zeros in the middle. The first run starts at index 0, and the final zero is at the last index. Neither end needs special handling.' },
}

const TEXT = {
  'input-output': 'The input is a JSON object with an array named nums. It holds 1 to 16 integers, each from -3 to 3. The output is one number: how many contiguous subarrays contain only zeros.',
  'expected-answer': 'For the current input, the answer is the count shown in the visual. Each zero-only subarray is counted once, however long it is. The walkthrough confirms the same total step by step.',
  'zero-rule': 'A subarray counts only when every value in it is exactly zero. A negative value is not zero, so it breaks any run. A single zero already forms one qualifying subarray on its own.',
  'count-by-right-end': 'Group the zero-only subarrays by their right end. Each position is the right end of some number of zero-only subarrays. Adding those per-position counts gives the answer.',
  'run-length-grows': 'At a zero, the subarrays that end there are the zero-only ones starting at each position of the current run. If the run has length k, there are exactly k of them. So each zero adds the current run length to the total.',
  'value-breaks-run': 'A non-zero value ends every subarray that would have crossed it, so the run restarts. The next zero starts counting again from one. This reset keeps the contributions of separate runs independent.',
  'check-every-pair': 'The most direct method tries every start and end pair and checks whether all values between them are zero. It is correct, but scanning each candidate makes the work grow roughly with the cube of the length. It is useful only for checking answers on small arrays.',
  'extend-from-each-start': 'A better version fixes a start and extends to the right while the values stay zero, counting each extension. Each zero-only subarray is visited once, but every start is still tried. The work is quadratic in the worst case.',
  'carry-run-length': 'Keep the length of the current zero run in one number, and add that number to the total at every position. A non-zero value resets it to zero. One pass with two variables gives the answer.',
  'chosen-strategy': 'Carry the current run length and a running total in one pass. Each zero adds the run length, and each non-zero value resets it. The method takes O(n) time and O(1) extra space.',
}

// The reason a trace phase matters, spoken before the frame's own message.
const PHASE_WHY = {
  zero: 'This value is zero, so the run that ends here grows by one. Every subarray ending here that starts inside the run is zero-only, so the whole run length is added.',
  break: 'This value is not zero, so no zero-only subarray can reach across it. The run length resets, and the total is left unchanged.',
  done: 'The loop has visited every position, so the total holds each zero-only subarray exactly once. Return that total.',
}

// One beat per trace frame for the implementation scenes; a text beat for the explanation scenes.
export function getLearningSteps({ scene, run }) {
  if (scene.phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `This phase does not occur for the current input, so this step is skipped. ${scene.title} has no frame to show here.` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id].narration, example: edgeExamples[EDGE[scene.id].example] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
