// Pure data for the guided story: fixed edge-case inputs, narration text, and beats built from the trace.
import { buildTrace } from './algorithm.js'

// Each requirement scene owns one edge case. The expected value is what the scene states and what the test checks.
export const EDGE_CASES = {
  'single-number': { input: { nums: [-4], k: 1 }, expected: -4 },
  'all-negative': { input: { nums: [-8, -3, -5, -6], k: 2 }, expected: -3 },
  'one-step-gap': { input: { nums: [2, -1, 3, -4, 5], k: 1 }, expected: 5 },
  'full-window': { input: { nums: [3, -10, 4, -2, 6], k: 5 }, expected: 13 },
  'skip-negative': { input: { nums: [5, -9, -7, 4], k: 3 }, expected: 9 },
  'expired-index': { input: { nums: [9, -30, -30, 4], k: 2 }, expected: 9 },
  'tied-values': { input: { nums: [6, 6, 6, -1, 6], k: 2 }, expected: 24 },
  'extreme-values': { input: { nums: [...Array(15).fill(-100), 100], k: 15 }, expected: 100 },
}

// Text scenes: each narration is 2 to 4 full sentences of original wording.
export const TEXT = {
  'input-output': [
    'The input is an object with a list nums and a number k. The list holds between 1 and 16 integers, each from -100 to 100.',
    'The number k is an integer from 1 to the length of the list, and it limits how far apart two chosen positions may be.',
    'The output is one number: the largest total of a nonempty subsequence that respects that limit.',
  ],
  'goal': [
    'A subsequence keeps the original order and may skip any positions. Only the chosen values are added up.',
    'Two chosen positions must be at most k apart, so a gap of k places is allowed but a larger gap is not.',
    'The answer must come from at least one value, so an all-negative list still returns a negative number.',
  ],
  'single-number': [
    'With one value, the only nonempty choice is that value itself. Here the value is -4 and k is 1, so the answer is -4.',
    'A solver that started from zero would wrongly report 0, which is not a sum that was actually chosen.',
    'The fix is to let the best chain start at any value, even a negative one.',
  ],
  'all-negative': [
    'When every value is negative, adding more values only makes the total smaller. The best choice is therefore one single value, the largest one.',
    'The list here is -8, -3, -5, -6, so the answer is -3 and no pair or longer chain can beat it.',
    'The nonempty rule is what forces a negative answer instead of an empty total of 0.',
  ],
  'one-step-gap': [
    'When k is 1, consecutive chosen positions must be neighbours, so the chosen values form one contiguous run.',
    'In the list 2, -1, 3, -4, 5 the best run is the whole list, which sums to 5.',
    'The problem becomes the classic maximum contiguous sum, and the window holds only the previous position.',
  ],
  'full-window': [
    'When k equals the length of the list, every pair of positions is close enough, so there is no gap limit at all.',
    'The best answer is then the sum of every positive value, because a negative value can always be skipped.',
    'Here the positive values are 3, 4 and 6, so the answer is 13.',
  ],
  'skip-negative': [
    'Sometimes the best earlier chain ends in a negative sum, and adding a new value to it would make things worse.',
    'In the list 5, -9, -7, 4 with k 3, joining the 4 to the chain that starts at 5 gives 9, while the chain through the negative values gives less.',
    'The solver therefore uses zero as the best earlier sum whenever the window holds only negative candidates.',
  ],
  'expired-index': [
    'An index that is more than k places back cannot be the previous chosen position, so it must leave the window.',
    'In the list 9, -30, -30, 4 with k 2, the value 9 sits three places before the 4, so joining them is not allowed.',
    'Without removing the 9, the solver would report 13, but the correct answer is 9.',
  ],
  'tied-values': [
    'Repeated values create equal candidates in the window, and the solver removes older equal or weaker candidates from the back.',
    'In the list 6, 6, 6, -1, 6 with k 2, the chain through positions 0, 1, 2 and 4 has four sixes and reaches 24.',
    'Keeping the newest of equal candidates is safe because it stays in reach for at least as long as the older one.',
  ],
  'extreme-values': [
    'This input uses the largest allowed length and the largest allowed magnitudes, which tests the bounds of the sums.',
    'Fifteen copies of -100 followed by one 100 with k 15 means that every earlier chain ends at -100 and cannot help the last value.',
    'The answer is therefore 100 from the last value alone.',
  ],
  'chain-sums': [
    'Reason first: the best sum that ends at one index can only be extended by a value that comes later. So the best sum ending at index i is nums[i] plus the best earlier sum within reach.',
    'If that earlier best is negative, adding it would only lower the total, so the solver treats it as zero.',
    'The operation is therefore a single addition, and the trace shows each dp value as it is formed.',
  ],
  'window-best': [
    'Reason first: each index needs the largest earlier best sum among the last k indices, and a full scan would repeat that work.',
    'The window slides one place to the right at a time, so one index enters and at most one leaves on each step.',
    'Tracking the largest value inside a sliding window is the sliding maximum problem, and the deque solves it cheaply.',
  ],
  'dominated-candidates': [
    'Reason first: if an older index has a best sum no larger than a newer index, the older index can never be the better pick later.',
    'The newer index is at least as good and also stays within reach for longer.',
    'So the solver removes weaker candidates from the back before it appends the new index.',
  ],
  'brute-force': [
    'Brute force tries every nonempty set of indices, checks that each gap is at most k, and keeps the best total.',
    'With n values there are 2 to the power n minus one such sets, so 16 values already mean 65535 sets to check.',
    'The method is simple and obviously correct, but its time grows exponentially and it is far too slow at the largest size.',
  ],
  'scan-previous-k': [
    'The dynamic programming version computes each best sum by scanning the previous k values and taking the largest.',
    'That costs O(n times k) time, which is quadratic when k is close to n.',
    'It is simpler than a deque, but it repeats comparisons that a moving window could reuse.',
  ],
  'segment-tree': [
    'A segment tree answers range maximum queries over the best sums computed so far.',
    'Each index costs O(log n) for its query and its update, so the total is O(n log n).',
    'It is correct and avoids quadratic work, but it needs more code and more memory than the monotonic deque.',
  ],
  'chosen-deque': [
    'The monotonic deque keeps the sliding maximum in amortized constant time per index, so the whole run is O(n).',
    'It needs one dynamic programming array and a short list of indices, and each index enters and leaves the window at most once.',
    'That combination is linear, easy to check against the trace, and the method this solver uses.',
  ],
}

// Implementation scenes map to one trace phase each; beats are the frames of that phase.
export const IMPLEMENTATION = {
  'start-state': { phase: 'start', title: 'Set up the table' },
  'expire-window': { phase: 'expire', title: 'Drop far indices' },
  'extend-sum': { phase: 'extend', title: 'Extend the sum' },
  'keep-monotonic': { phase: 'store', title: 'Keep the window monotonic' },
  complete: { phase: 'done', title: 'Report the answer' },
}

export function edgeRun(sceneId) {
  const edge = EDGE_CASES[sceneId]
  return edge ? buildTrace(edge.input) : null
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (EDGE_CASES[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' '), edge: scene.id }]
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' ') }]
  const op = IMPLEMENTATION[scene.id]
  if (op) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === op.phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: 'This operation does not happen for the current input.' }]
  }
  return [{ title: scene.title, narration: scene.title }]
}
