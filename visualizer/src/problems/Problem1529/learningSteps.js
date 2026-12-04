// Pure narration for the guided story. Edge inputs are authored for this guide and are not taken from any statement.
export const edgeExamples = {
  'edge-no-flips': '0000',
  'edge-one-flip-covers-all': '1111',
  'edge-flip-at-final': '0001',
  'edge-alternating': '1010',
  'edge-single-bit': '1',
  'mixed-runs': '110100',
}

const STATIC = {
  'problem-goal': 'You start with a bulb string where every bulb is off, written as zeros. One operation picks an index and flips every bulb from that index to the end. Your task is to reach the target string with the fewest such operations.',
  'problem-count': 'The answer is one number: how many suffix flips are used. The order of flips is not reported, so the visual only tracks the current state and the count. A target of all zeros needs none.',
  'bit-domain': 'The target is a string made only of 0 and 1, and each character is one bulb. Position 0 is the leftmost bulb. The parser accepts between 1 and 12 characters.',
  'start-all-zero': 'Every bulb begins at 0, so the starting state is a run of zeros. Any bulb that must end at 1 has to be changed by at least one flip. This fixed start is what the scan compares against.',
  'suffix-flip-meaning': 'A flip at index i inverts every bulb from i to the last one. Because the flip always reaches the end, it affects every later bulb at once. Two flips at the same index cancel each other.',
  'edge-no-flips': 'If the target is all zeros, no bulb needs to change. For "0000" the scan never finds a mismatch, so the answer is 0. The loop still runs once per bulb, but it adds nothing to the count.',
  'edge-one-flip-covers-all': 'If the target is all ones, a single flip at index 0 changes every bulb at once. For "1111" the first position mismatches and every later position then matches. The answer is 1.',
  'edge-flip-at-final': 'If only the last bulb is different, the flip starts at the final position and covers one bulb. For "0001" the scan passes three matching positions and then flips once. The answer is 1.',
  'edge-alternating': 'An alternating target changes value at every position, so each position starts a new flip. For "1010" the answer is 4. Each neighbouring pair differs, so every position needs its own boundary.',
  'edge-single-bit': 'A one-character target is the smallest input. "1" needs one flip at index 0, while "0" needs none. The same scan handles both without a special case.',
  'track-state': 'After some flips, the value at the current position is already fixed by those flips. Only the difference between that value and the target bit matters now. The scan therefore needs just one variable for the state.',
  'change-points': 'Walking left to right, a flip is needed exactly where the target changes value compared with the state before it. Starting from 0, a leading 1 counts as a change. Each change point is where a new flip must begin.',
  'minimal-count': 'Each flip toggles exactly one boundary between neighbouring bulbs, so it can fix at most one change point. The number of change points is therefore a lower bound on the flips. Starting a flip at every change point reaches that bound, so it is minimal.',
  'simulate-each-flip': 'Another method applies the flips literally: for each mismatch, invert the whole suffix in an array and continue. This gives the same count but rewrites up to n bulbs for each flip. The time is O(n^2) in the worst case.',
  'try-all-flip-sets': 'A brute-force method tries every subset of starting indices and keeps the smallest one that produces the target. With n bulbs there are 2 to the power n subsets, so this only suits tiny inputs. It confirms the answer but does not scale.',
  'right-to-left-attempt': 'You might try scanning from the right, where the last bulb seems to decide the final flip. But earlier flips change the value at every position, so the right side is not fixed. Without tracking the state, a greedy choice cannot be made from the right.',
  'chosen-scan': 'Use one left-to-right scan that keeps a single state bit and counts mismatches. This gives the answer in O(n) time with O(1) extra space. It is the simplest method that matches the minimality argument.',
}

// Implementation scenes: one per trace phase. Each beat is drawn from a trace frame with that phase.
const IMPL_PHASE = { 'impl-start': 'start', 'impl-flip': 'flip', 'impl-match': 'match', 'impl-done': 'done' }
const IMPL_LEAD = {
  start: 'Set up the scan state before reading any bulb.',
  flip: 'This position starts a new suffix flip.',
  match: 'This position already matches, so the scan moves on.',
  done: 'The scan is finished and the count is the answer.',
}

export function getLearningSteps({ scene, run }) {
  const phase = IMPL_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${IMPL_LEAD[phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: STATIC[scene.id] ?? scene.title }]
}
