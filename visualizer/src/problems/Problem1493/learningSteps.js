// Pure data and narration for the guided story. No JSX here, so the node tests can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each answer is checked against the solver in the tests.
export const EDGE_EXAMPLES = {
  'one-element-zero': { nums: [0], answer: 0 },
  'one-element-one': { nums: [1], answer: 0 },
  'all-ones': { nums: [1, 1, 1, 1], answer: 3 },
  'all-zeros': { nums: [0, 0, 0], answer: 0 },
  'zero-at-start': { nums: [0, 1, 1, 1], answer: 3 },
  'zero-at-end': { nums: [1, 1, 1, 0], answer: 3 },
  'adjacent-zeros': { nums: [1, 0, 0, 1, 1], answer: 2 },
  'separated-zeros': { nums: [1, 0, 1, 1, 0, 1], answer: 3 },
  'max-length': { nums: Array(20).fill(1), answer: 19 },
}

const edgeText = {
  'one-element-zero': ({ nums, answer }) => `The list is ${JSON.stringify(nums)}: a single zero. The one deletion removes it, so nothing is left and the answer is ${answer}.`,
  'one-element-one': ({ answer }) => `The list holds a single one. The mandatory deletion removes it, so the answer is ${answer} even though no zero appears.`,
  'all-ones': ({ nums, answer }) => `Every value in ${JSON.stringify(nums)} is a one, so no zero needs to be counted. The deletion still happens, which leaves ${answer} ones in a run.`,
  'all-zeros': ({ answer }) => `Every value is a zero. Each stretch of ones is empty after the deletion, so the answer is ${answer}.`,
  'zero-at-start': ({ nums, answer }) => `The first value of ${JSON.stringify(nums)} is a zero, so the single deletion can remove it from the left edge. The ones after it form a run of ${answer}.`,
  'zero-at-end': ({ nums, answer }) => `The last value of ${JSON.stringify(nums)} is a zero, so the deletion can remove it from the right edge. The three ones before it stay together, giving ${answer}.`,
  'adjacent-zeros': ({ nums, answer }) => `Two zeros in a row, as in ${JSON.stringify(nums)}, cannot both be removed by one deletion. The window must move past one of them, and the answer is ${answer}.`,
  'separated-zeros': ({ nums, answer }) => `Zeros separated by ones, as in ${JSON.stringify(nums)}, let one window keep a single zero. The best such window has length 4, so the answer is ${answer}.`,
  'max-length': ({ answer }) => `The largest allowed input has 20 values. For twenty ones the answer is ${answer}, because one element must still be deleted.`,
}

const edgeTitles = {
  'one-element-zero': 'A single zero',
  'one-element-one': 'A single one',
  'all-ones': 'All ones',
  'all-zeros': 'All zeros',
  'zero-at-start': 'Zero at the start',
  'zero-at-end': 'Zero at the end',
  'adjacent-zeros': 'Adjacent zeros',
  'separated-zeros': 'Zeros with ones between',
  'max-length': 'Longest allowed input',
}

// Text scenes. Narration is the joined lines: 2 to 4 full sentences each.
const textScenes = {
  'input-output': { title: 'Input and output', lines: [
    'The input is a list of 0s and 1s.',
    'The answer is the length of the longest run of ones that remains after exactly one element is deleted.',
  ] },
  goal: { title: 'The goal', lines: [
    'Deleting one element is mandatory, even when the list contains no zero.',
    'So the answer counts the ones that stay together once that deletion has happened.',
  ] },
  'delete-exactly-one': { title: 'Exactly one deletion', lines: [
    'The deletion cannot be skipped, so a run of ones with no zero still loses one element.',
    'Read the answer as the longest stretch that could survive a single removal.',
  ] },
  'window-holds-one-zero': { title: 'Window with one zero', lines: [
    'The one deletion can remove a single zero, so a window that holds at most one zero is the right candidate.',
    'Every element in such a window can be kept except that one zero, which the deletion removes.',
  ] },
  'length-minus-one': { title: 'Length minus one', lines: [
    'The deletion is forced, so a window of length L always gives L minus 1 ones.',
    'This holds even when the window contains no zero, because one of its elements must still go.',
  ] },
  'shrink-on-second-zero': { title: 'Shrink on a second zero', lines: [
    'A window with two zeros cannot be repaired by one deletion.',
    'So the left edge moves right until only one zero is left, and the window becomes valid again.',
  ] },
  'brute-force': { title: 'Try every deletion', lines: [
    'Delete each index in turn, scan the rest for the longest run of ones, and keep the largest result.',
    'Each scan costs O(n) and there are n deletions, so the cost is O(n^2) time with O(1) extra space.',
    'It is the simplest version to check by hand, but it slows down quickly as the list grows.',
  ] },
  'run-lengths': { title: 'Run lengths', lines: [
    'Record the lengths of each run of ones, where runs are separated by single zeros.',
    'The best answer is the largest sum of two neighbouring runs, which takes O(n) time.',
    'It needs an array of run lengths, so it uses O(n) extra space.',
  ] },
  'recount-window': { title: 'Recount the window', lines: [
    'Keep the same window idea but count its zeros from scratch at every right edge.',
    'The recount costs O(n) each time, so the total is O(n^2) time, although the logic is the same.',
  ] },
  'chosen-window': { title: 'Sliding window with one zero allowed', lines: [
    'The sliding window keeps one running count of zeros and only moves its two edges forward.',
    'That gives O(n) time and O(1) extra space, with no rescans and no run array.',
  ] },
}

const buildReason = {
  start: 'Start with an empty window so the answer can grow from zero.',
  extend: 'Each new index joins the window on the right, so every element is visited once.',
  zero: 'A zero uses up the single deletion allowance, so it has to be counted.',
  shrink: 'A second zero breaks the rule, so the left edge moves right until one zero remains.',
  record: 'A window with at most one zero yields its length minus one, so the best value is updated.',
  done: 'Once the right edge has passed the last index, the best recorded value is the answer.',
}

const buildScenes = {
  'build-start': { phase: 'start', title: 'Start the window' },
  'build-extend': { phase: 'extend', title: 'Extend right' },
  'build-zero': { phase: 'zero', title: 'Count a zero' },
  'build-shrink': { phase: 'shrink', title: 'Shrink left' },
  'build-record': { phase: 'record', title: 'Record the length' },
  'build-done': { phase: 'done', title: 'Return the answer' },
}

export const sceneTitles = Object.fromEntries([
  ...Object.entries(textScenes).map(([id, scene]) => [id, scene.title]),
  ...Object.entries(edgeTitles).map(([id, title]) => [id, title]),
  ...Object.entries(buildScenes).map(([id, scene]) => [id, scene.title]),
])

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (buildScenes[id]) {
    const { phase } = buildScenes[id]
    const frames = run?.frames?.filter(frame => frame.phase === phase) ?? []
    if (!frames.length) return [{ title: scene.title, narration: 'This operation is not needed for the current input.' }]
    return frames.map(frame => ({ title: scene.title, narration: `${buildReason[phase]} ${frame.message}`, step: frame }))
  }
  if (EDGE_EXAMPLES[id]) {
    return [{ title: scene.title, narration: edgeText[id](EDGE_EXAMPLES[id]), example: EDGE_EXAMPLES[id] }]
  }
  const text = textScenes[id]
  if (!text) return [{ title: scene.title, narration: 'This scene has no narration yet.' }]
  return [{ title: scene.title, narration: text.lines.join(' ') }]
}
