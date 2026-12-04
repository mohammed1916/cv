// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. Each is written for this visualizer, not copied from any problem statement.
// Scenes that share an input reuse the same entry, so there are six inputs for eight edge scenes.
// Values stay non-negative: the solver's best-table starts at 0, so a negative minimum cannot be recorded (see the review note).
export const edgeExamples = {
  single: [5],
  equal: [3, 3, 3],
  increasing: [1, 2, 4],
  decreasing: [6, 3, 1],
  mixed: [0, 100000, 4],
  repeated: [1, 5, 1, 5],
}

// Which authored input each edge-case scene demonstrates.
export const edgeInputs = {
  'edge-single-window': 'single',
  'edge-equal-values': 'equal',
  'edge-increasing': 'increasing',
  'edge-decreasing': 'decreasing',
  'edge-zero-value': 'mixed',
  'edge-extreme-values': 'mixed',
  'edge-repeated-minimum': 'repeated',
  'edge-whole-array': 'increasing',
}

// Brute-force reference used only to state the answers the scenes describe.
// For each window size k, take the minimum of every window of that size and keep the largest.
export function windowAnswers(nums) {
  return nums.map((_, index) => {
    const size = index + 1
    let best = -Infinity
    for (let start = 0; start + size <= nums.length; start++) {
      best = Math.max(best, Math.min(...nums.slice(start, start + size)))
    }
    return best
  })
}

const PHASE_LINES = {
  left: 'Scan from the left: the nearest smaller value bounds how far this value can stretch to the left.',
  right: 'Scan from the right: the nearest smaller value bounds how far this value can stretch to the right.',
  spans: 'Each value is the minimum of every window between its two bounds, so that span length gives a candidate.',
  spread: 'A longer window contains shorter windows, so a shorter length can keep the best value from a longer one.',
  done: 'Every window size now has its answer, read in increasing size order.',
}

const TEXT = {
  'problem-input-output': 'The input is a list of 1 to 12 integers, each between -100000 and 100000. The output has one number for every window size, from 1 up to the length of the list.',
  'problem-expected-answer': 'For window size k, look at every contiguous block of k values and take its smallest value. The answer for k is the largest of those smallest values.',
  'requirement-window-size-rule': 'A window is a contiguous block of values. For size k there are n minus k plus 1 windows, and the answer for size k uses only windows of exactly that size.',
  'edge-single-window': 'With one value there is one window of size 1, and it contains that value. The answer is the value itself, so the output is the single number [5].',
  'edge-equal-values': 'Equal values share overlapping spans, because neither one is smaller than the other. Every window of size 3 has minimum 3, so the output is [3, 3, 3].',
  'edge-increasing': 'In a strictly increasing list, the largest value is the best single-element window. Size 2 windows start at 1 and 2, so the best size 2 minimum is 2, and size 3 has only the whole list with minimum 1, giving [4, 2, 1].',
  'edge-decreasing': 'In a strictly decreasing list, each window is bounded by its last element. The best size 2 window is [6, 3] with minimum 3, and the whole list has minimum 1, giving [6, 3, 1].',
  'edge-zero-value': 'Zero is an ordinary value, so any window containing it has minimum 0. In [0, 100000, 4], the size 2 windows have minimums 0 and 4, so the answer for size 2 is 4 and zero does not win.',
  'edge-extreme-values': 'A value at the top of the range is still compared like any other. In [0, 100000, 4] the largest value is the best single-element window, so the first answer is 100000.',
  'edge-repeated-minimum': 'Two separate copies of the minimum 1 each cover a different span, but both spans are still bounded by the 1s. Every window of size 2 or more contains a 1, so the answers are [5, 1, 1, 1].',
  'edge-whole-array': 'For the largest window size there is exactly one window, the whole list. Its answer is the smallest value in the list, which is 1 for [1, 2, 4], so the last entry is 1.',
  'intuition-nearest-smaller': 'A value stays the minimum of a window only while no smaller value is inside it. So its widest window stops just before the nearest smaller value on each side.',
  'intuition-span-length': 'If a value is the minimum of a span of length L, that value is a candidate answer for window size L. Other windows of size L with a larger minimum can only improve it.',
  'intuition-longer-serves-shorter': 'Any window of size k+1 contains two windows of size k, and each has a minimum at least as large. So the answer for size k is never smaller than the answer for size k+1.',
  'alternative-every-window': 'Trying every start and every size, then taking the minimum of each window, is correct. It costs about n cubed steps, which is fine for 12 values but not for large inputs.',
  'alternative-sliding-minimum': 'For each window size, a monotonic deque can give every window minimum in one pass. Repeating that for every size is correct, and the work is about n squared.',
  'alternative-span-stack': 'A monotonic stack finds each value’s widest span in one pass from each side. Each value then gives a single candidate, so the total work is linear.',
  'selection-chosen-strategy': 'Use the monotonic stack spans: find each value’s left and right bounds, record its best minimum at its span length, then carry larger-window answers down to smaller lengths.',
}

const FRAME_PHASES = {
  left: ['left'],
  right: ['right'],
  spans: ['spans'],
  spread: ['spread'],
  done: ['done'],
}

const FALLBACK = {
  spread: 'With a single value there is no length to carry down, so this step does not run. The one answer is already in place.',
}

// Implementation scenes: one beat per trace frame of the matching phase, narrated with the phase purpose and the frame message.
// Other scenes: one text beat.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_LINES[step.phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
