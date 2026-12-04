// Pure data and narration for the guided story. No JSX here.
import { buildTrace } from './algorithm.js'

// Fixed example inputs for the requirement scenes. Each scene shows its own input, not the user's current one.
export const EDGE_CASES = {
  'no-vowels': { title: 'No vowels', input: { text: 'xyz', k: 3 }, answer: 0, note: 'Every letter is a consonant, so every window scores 0 and the count never rises.' },
  'only-vowels': { title: 'Only vowels', input: { text: 'aeiou', k: 2 }, answer: 2, note: 'Every letter is a vowel, so each full window counts all of its k letters.' },
  'minimal-consonant': { title: 'Minimal input, consonant', input: { text: 'b', k: 1 }, answer: 0, note: 'With one letter and no vowel, the only window is that letter, which scores 0.' },
  'minimal-vowel': { title: 'Minimal input, vowel', input: { text: 'a', k: 1 }, answer: 1, note: 'With one letter that is a vowel, the only window scores 1.' },
  'whole-string': { title: 'Window covers the whole text', input: { text: 'aei', k: 3 }, answer: 3, note: 'When k equals the length there is exactly one window, so nothing slides and the answer is its count.' },
  'window-one': { title: 'Window of length one', input: { text: 'bao', k: 1 }, answer: 1, note: 'With k = 1 every window is a single letter, so the best is 1 as soon as any letter is a vowel.' },
  'repeated-vowels': { title: 'Repeated vowels', input: { text: 'aaaa', k: 2 }, answer: 2, note: 'Repeated vowels are still counted at every position, so a window of two identical vowels scores 2.' },
  'tie-keeps-first': { title: 'Tie with the best', input: { text: 'axa', k: 2 }, answer: 1, note: 'The second window ties the first at 1, and a tie does not replace the best, so the best stays at start 0.' },
  'best-at-end': { title: 'Best window at the end', input: { text: 'bbbaei', k: 3 }, answer: 3, note: 'The strongest window is the last one, so the best must be updated while sliding to the end rather than returned early.' },
}

export function edgeRun(id) {
  const edge = EDGE_CASES[id]
  return edge ? buildTrace(edge.input) : null
}

const TEXT = {
  'input-output': ['The input is a lowercase string and an integer k, given here as a JSON object with text and k.', 'The output is the largest number of vowels found in any substring of length k.', 'The vowels are a, e, i, o and u, and every other letter is a consonant.'],
  'expected-answer': ['A substring of length k is a run of exactly k neighbouring letters.', 'Count the vowels in each such run, then keep the greatest count.', 'A text of n letters has n minus k plus 1 runs of length k to check.'],
  'overlap-reuse': ['Two neighbouring windows of length k share k minus 1 letters.', 'Recounting each window from scratch would look at those shared letters again.', 'Sliding keeps the old count, so the shared letters are never counted twice.'],
  'change-only': ['Reason first: moving the window one place changes only two letters, the one entering on the right and the one leaving on the left.', 'Only those two letters can change the vowel count, so the update is a fixed amount of work.', 'That is why one step costs the same no matter how long k is.'],
  'compare-each-window': ['Every full window must be considered, because the best one can sit anywhere in the text.', 'After each slide, compare the current count with the best so far and keep the larger value.', 'A window that does not beat the best leaves the best unchanged.'],
  'brute-force': ['Count the vowels in every window of length k from scratch.', 'There are n minus k plus 1 windows and each one takes k steps, so the time is about n times k with O(1) extra space.', 'It is the simplest code and a correct baseline, but it is slow when k is large.'],
  'prefix-sums': ['Build an array where entry i holds the number of vowels among the first i letters.', 'Each window count is then one subtraction, so the scan takes O(n) time.', 'The cost is an extra O(n) array, which trades memory for a very direct formula.'],
  'vowel-positions': ['Store the sorted positions where vowels occur.', 'For each window, use binary search to count the stored positions that fall inside it.', 'This takes O(n log n) time and O(n) space, which is correct but more work than the sliding window.'],
  'chosen-window': ['The sliding window does one add and one remove per step, so the whole scan is O(n) time.', 'It needs only the count and the best so far, which is O(1) extra space.', 'Brute force repeats work the window already did, and prefix sums need memory the window never uses.'],
}

const REASON = {
  start: 'Count the first window directly, because there is no earlier window to slide from.',
  update: 'Sliding changes the count only by the entering letter and the leaving letter.',
  inspect: 'Compare the new count with the best so far, and keep the larger one.',
  done: 'Once the last window has been checked, the best count is the answer.',
}

const IMPLEMENTATION = {
  'first-window': 'start',
  slide: 'update',
  compare: 'inspect',
  complete: 'done',
}

export function getLearningSteps({ scene, run }) {
  const title = scene.title
  if (EDGE_CASES[scene.id]) {
    const edge = EDGE_CASES[scene.id]
    const result = buildTrace(edge.input).result
    const narration = `The input is "${edge.input.text}" with k = ${edge.input.k}. ${edge.note} The answer is ${result}.`
    return [{ title: edge.title, narration }]
  }
  if (TEXT[scene.id]) return [{ title, narration: TEXT[scene.id].join(' ') }]
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title, narration: `${REASON[phase]} ${step.message}`, step }))
    return [{ title, narration: 'This operation does not run for this input, because the window covers the whole text or the text has no slide.' }]
  }
  return [{ title, narration: scene.title }]
}
