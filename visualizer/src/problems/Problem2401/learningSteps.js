// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Six authored example arrays for the edge-case scenes. They are invented for teaching, not copied from any problem statement.
export const edgeExamples = {
  single: [17],
  repeated: [6, 6, 6],
  powers: [1, 2, 4, 8, 16],
  highBit: [31, 16, 8],
  multiDrop: [1, 2, 4, 8, 3],
  sharedBit: [6, 1, 4],
}

// Two values clash when they have at least one set bit in common.
export function sharesBit(a, b) {
  return (a & b) !== 0
}

// Brute force over every subarray. The window method must agree with this reference answer.
export function longestNiceLength(nums) {
  let best = 0
  for (let i = 0; i < nums.length; i++) {
    for (let j = i; j < nums.length; j++) {
      let nice = true
      for (let a = i; a <= j && nice; a++) {
        for (let b = a + 1; b <= j; b++) {
          if (sharesBit(nums[a], nums[b])) { nice = false; break }
        }
      }
      if (nice) best = Math.max(best, j - i + 1)
    }
  }
  return best
}

const PHASE_OF = {
  'shrink-window': 'shrink',
  'grow-window': 'grow',
  'return-result': 'done',
}

const PHASE_REASON = {
  shrink: 'A clash means the new value shares a set bit with the window mask, so the window cannot hold both. The left value must leave the window before the new value can join.',
  grow: 'Once the new value shares no bit with the mask, it joins the window and its bits are added to the mask. The window is nice again, so its length counts toward the answer.',
  done: 'Every right end has now been checked. The best window length seen during the scan is the answer.',
}

const NO_STEP = {
  shrink: 'No value in this input shares a bit with the window, so the window never shrinks here.',
}

const TEXT = {
  'input-output': 'The input is an object with a nums array of 1 to 14 integers, each from 1 to 31. The answer is the length of the longest contiguous subarray in which no two values share a set bit. The example below shows how the values fit together.',
  'expected-answer': 'For the current input, the answer is the longest window the scan finds. A window with one value is always nice, so the answer is at least 1. The trace below reaches the same number.',
  'window-rule': 'Two values inside one subarray must not have a common set bit. Compare the binary patterns, not the sizes. A window of one value satisfies the rule trivially.',
  'or-mask': 'The OR of the window collects every bit used by its values. A new value clashes exactly when it shares a bit with that OR. One AND operation checks all of its bits at once.',
  'xor-removal': 'When the left value leaves the window, XOR removes its bits from the mask. This is exact because no other value in the window uses those bits. The mask therefore stays correct after each removal.',
  'conflict-check': 'A clash check is a single AND between the new value and the mask. A zero result means no shared bit, so the value can join. A non-zero result means the window must shrink first.',
  'pairwise-check': 'One approach compares every pair of values inside every subarray. It is correct, but the number of comparisons grows quickly with the array length. The window method avoids repeating those comparisons.',
  'restart-from-each-start': 'Another approach starts a fresh window at each index and extends it to the right until a clash. It is quadratic in the array length, because the windows overlap heavily. The sliding window reuses work from the previous start.',
  'sliding-window-or': 'The sliding window with an OR mask only moves its pointers to the right. Each value enters the window once and leaves it at most once. The total work is linear in the array length.',
  'chosen-window': 'The chosen method keeps a left pointer, a right pointer, and a mask of used bits. The trace that follows uses exactly this method. Each step either shrinks from the left or grows on the right.',
}

const EDGE = {
  'edge-singleton': 'A single value has no pair to compare, so no pair can share a bit. The answer for one value is 1. The example shows that one value is always a nice subarray.',
  'edge-repeated': 'Equal values share every set bit they have, so two equal values always clash. Values are at least 1, so every repeat clashes. The window can hold only one copy of a repeated value.',
  'edge-powers': 'Distinct powers of two have exactly one set bit each, and no two of them share a bit. A whole run of them forms one nice window. The example shows the full run is accepted.',
  'edge-adjacent': 'Two neighbours with no shared bit can sit in the same window. Only a shared bit between two values inside the window matters. Being neighbours does not make two values special.',
  'edge-high-bit': 'The value 31 uses all five low bits, so it clashes with most other values. The window must drop it before a value such as 16 can join. Large values follow the same rule as small ones.',
  'edge-several-drops': 'A new value can share bits with several earlier values. The left pointer may then move more than once before the window is nice again. Each drop XORs one value out of the mask.',
  'edge-far-share': 'A value can clash with an element that is not adjacent to it. The check uses the full mask, so a far value that holds the same bit still forces a shrink. In this example the first value must leave before the last one can join.',
  'edge-recovery': 'After a clash the window continues from its new left pointer, not from the start of the array. Earlier windows stay recorded through the best length. The scan never restarts from scratch.',
}

const TEXT_AND_EDGE = { ...TEXT, ...EDGE }

// One beat per trace frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_REASON[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: NO_STEP[phase] ?? PHASE_REASON[phase] }]
  }
  return [{ title: scene.title, narration: TEXT_AND_EDGE[scene.id] ?? scene.title }]
}
