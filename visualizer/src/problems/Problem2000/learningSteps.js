// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so node:test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are not taken from any problem statement.
export const edgeExamples = {
  boundaryFirst: { word: 'table', ch: 't' },
  absent: { word: 'example', ch: 'z' },
  boundaryLast: { word: 'stone', ch: 'e' },
  singleChar: { word: 'q', ch: 'q' },
  oddMiddle: { word: 'abcde', ch: 'c' },
  laterCopies: { word: 'leetcode', ch: 'e' },
}

const resultOf = key => buildTrace(edgeExamples[key]).result

// Text narration per scene. Each entry is 2 to 4 sentences; answers come from the real trace.
const TEXT = {
  'input-output': () => [
    'The input is a word of lowercase letters and one lowercase letter ch.',
    'The output is the same word with the prefix up to the first ch reversed.',
  ],
  'expected-answer': run => [
    run ? `For the current input, the answer is ${run.result}.` : 'The answer is the word with its prefix reversed.',
    'When ch does not occur, the answer is the word itself.',
  ],
  'occurrence-rule': () => [
    'Only the first occurrence of ch sets the end of the reversed prefix.',
    'Later occurrences of ch are ordinary letters and keep their places.',
  ],
  'intuition-boundary': () => [
    'The first occurrence of ch fixes where the reversed prefix ends.',
    'Anything after that boundary is never moved.',
  ],
  'intuition-mirror': () => [
    'Inside the prefix, position i pairs with position boundary minus i.',
    'Swapping these mirrored pairs from the outside in reverses the segment in place.',
  ],
  'alt-slice-reverse': () => [
    'Take the prefix as a slice, reverse it, and join it with the untouched suffix.',
    'This reads clearly, but it builds a new string for the prefix.',
  ],
  'alt-stack': () => [
    'Push each prefix letter onto a stack, then pop them back out to rebuild the prefix.',
    'The last letter pushed is the first popped, which reverses the order.',
    'This is linear time, but it needs a stack as large as the prefix.',
  ],
  'alt-build-backwards': () => [
    'Loop from the boundary down to index 0 and append each letter to a new array.',
    'Then append the suffix unchanged.',
    'This is linear time and easy to check, but it also needs a second array.',
  ],
  'chosen-two-pointers': () => [
    'Copy the characters once, then use a left pointer at 0 and a right pointer at the boundary.',
    'Swap the two letters and move the pointers inward until they meet.',
    'Each swap fixes two positions, so the work is linear with no extra structure.',
  ],
  'edge-boundary-first': () => [
    'The first t sits at index 0, so the reversed prefix holds one letter.',
    `Reversing one letter changes nothing, so the answer is ${resultOf('boundaryFirst')}.`,
  ],
  'edge-absent': () => [
    'The letter z does not occur in example, so there is no boundary.',
    `The word is returned unchanged: ${resultOf('absent')}. No swap runs.`,
  ],
  'edge-boundary-last': () => [
    'The first e is the last letter of stone, so the whole word is the prefix.',
    `The entire word reverses to ${resultOf('boundaryLast')}.`,
  ],
  'edge-single-character': () => [
    'A one-letter word whose only letter is ch has a prefix of length one.',
    `Nothing moves, so the result is ${resultOf('singleChar')}.`,
  ],
  'edge-odd-middle': () => [
    'In abcde the first c sits in the middle, so the prefix abc has an odd length.',
    'The middle letter stays put while the outer pair swaps.',
    `The result is ${resultOf('oddMiddle')}, with d and e untouched.`,
  ],
  'edge-later-copies': () => [
    'leetcode has e at indices 1, 2 and 7, but only index 1 sets the boundary.',
    'The prefix le reverses to el, and every later letter keeps its place.',
    `The result is ${resultOf('laterCopies')}.`,
  ],
  'edge-input-limits': () => [
    'The word must have between 1 and 100 lowercase letters in this visualization.',
    'Longer words or uppercase letters are rejected before any step runs.',
  ],
  'edge-invalid-input': () => [
    'ch must be exactly one lowercase letter.',
    'A longer string or a digit is rejected, so no trace is produced.',
  ],
}

const PHASE_TEXT = {
  start: 'The search for the first occurrence sets the boundary for the reversal.',
  swap: 'Each swap moves the left pointer right and the right pointer left.',
  done: 'The prefix is now reversed and the suffix is unchanged.',
}

const IMPLEMENTATION = new Set(['start', 'swap', 'done'])

// One beat per trace frame of the matching phase; a fallback beat when the phase has no frames.
export function getLearningSteps({ scene, run }) {
  const title = scene.title
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return [{ title, narration: PHASE_TEXT[scene.id] }]
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (frames.length) {
      return frames.map(step => ({
        title,
        narration: [PHASE_TEXT[step.phase], step.message, `Current characters: ${step.snapshot.chars.join('')}.`].join(' '),
        step,
      }))
    }
    return [{ title, narration: 'The requested letter is absent, so no swap step runs and the word passes through unchanged.' }]
  }
  const text = TEXT[scene.id]
  if (!text) return []
  return [{ title, narration: text(run).join(' ') }]
}
