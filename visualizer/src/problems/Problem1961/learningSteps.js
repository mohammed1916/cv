// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored example inputs, shared by the requirement scenes. None is taken from a problem statement.
export const edgeExamples = {
  endsInside: { s: 'catdo', words: ['cat', 'dog'] },
  tooShort: { s: 'catdogs', words: ['cat', 'dog'] },
  firstWord: { s: 'a', words: ['a', 'bc'] },
  matchAfter: { s: 'catdog', words: ['cat', 'dog', 'bird'] },
  duplicates: { s: 'abab', words: ['ab', 'ab'] },
  longWord: { s: 'ab', words: ['abc'] },
}

// Each requirement scene names the example it teaches and the answer that example must produce.
export const edgeScenes = {
  'edge-ends-inside-word': { example: 'endsInside', answer: false },
  'edge-too-short': { example: 'tooShort', answer: false },
  'edge-first-word-matches': { example: 'firstWord', answer: true },
  'edge-match-after-several': { example: 'matchAfter', answer: true },
  'edge-duplicate-words': { example: 'duplicates', answer: true },
  'edge-first-word-not-prefix': { example: 'longWord', answer: false },
  'edge-extra-words-ignored': { example: 'firstWord', answer: true },
  'edge-word-longer-than-target': { example: 'longWord', answer: false },
}

const EDGE_TEXT = {
  'edge-ends-inside-word': 'The target catdo stops one letter short of the word dog. Reading cat matches the start of the target, so the loop keeps going. Appending dog builds catdog, which is longer than the target and cannot be a prefix of it, so the answer is false.',
  'edge-too-short': 'The target catdogs is one letter longer than the two words together. Reading cat and dog builds catdog, which is still a prefix of the target, but no word is left to append. The answer is false.',
  'edge-first-word-matches': 'The target a equals the first word exactly. The build matches as soon as the first word is appended, so the answer is true.',
  'edge-match-after-several': 'The target catdog is not matched by cat alone. After dog is appended the build equals the target, so the answer is true, and the word bird is never needed.',
  'edge-duplicate-words': 'The same word may appear twice in the array. Appending ab gives ab, a prefix of abab, and appending the second ab gives abab, which equals the target. The answer is true.',
  'edge-first-word-not-prefix': 'The first word abc is not a prefix of the target ab. The build abc is not equal to ab and ab does not start with abc, so the answer is false at the first word.',
  'edge-extra-words-ignored': 'The array has a second word bc that the check never needs. The first word already produces the target a, so the loop returns true at once and bc is not read.',
  'edge-word-longer-than-target': 'The target ab is shorter than the only word abc. A build can match only if it is no longer than the target, so the first append already overshoots and the answer is false.',
}

const TEXT = {
  'input-output': 'The input is a target string s and an array of words. The output is true when joining some nonempty prefix of the array, in order, gives exactly s, and false otherwise.',
  'expected-answer': 'The answer depends only on whether one whole-word prefix of the array spells s exactly. Partial words never count toward the answer.',
  'one-pass-build': 'Keep one growing string and append the next word each time. Each word is read once, in order, so the work follows the total number of characters.',
  'stop-early': 'Once the build is not a prefix of s, adding more words only makes it longer and further from s. The loop can therefore return false at that point.',
  'whole-word-rule': 'The target may end partway through a word, but that does not count as a match. Only a build made of complete words, in order, can equal s.',
  'join-every-prefix': 'Joining each prefix of the array and comparing it with s is correct and simple. It rebuilds the same text many times, so it does repeated work.',
  'slice-compare': 'Each word can be compared with the matching slice of s at the current offset. This avoids building a string, but the offset bookkeeping is easier to get wrong.',
  'pointer-walk': 'A pointer over s can advance through each word one character at a time. It is also correct, but the one-string build reads the same way and is clearer.',
  'chosen-strategy': 'Append whole words to one build and compare it with s after each append. Stop at a match, or at the first build that is no longer a prefix of s.',
  'build': 'Each append adds one whole word to the build. The build is then checked against the target before any later word is read.',
  'done': 'The loop has ended, so the stored result is final. It is true only when some build exactly matched the target.',
}

// The build frame's wording depends on what the frame shows: an append, a match, or a stop.
function buildNarration(frame) {
  const { s, built, word } = frame
  if (frame.matched) return `The build "${built}" equals the target, so the answer is true. Later words are not needed, so the loop returns here.`
  if (frame.stop) return `The build "${built}" is not a prefix of "${s}", so no later word can repair it. The loop returns false now.`
  if (built === s) return `Append "${word}" to the build, which now reads "${built}", the whole target. The next check compares it with s.`
  if (s.startsWith(built)) return `Append "${word}" to the build, which now reads "${built}". It is still a prefix of "${s}", so the next word is needed.`
  return `Append "${word}" to the build, which now reads "${built}". It is no longer a prefix of "${s}", so the loop is about to stop.`
}

function doneNarration(frame) {
  return frame.result
    ? `The loop has ended with the build "${frame.built}", which matched the target. The answer is true.`
    : `The loop has ended with the build "${frame.built}", and no whole-word prefix equalled the target. The answer is false.`
}

// One beat per trace frame for the implementation scenes; a text beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'build' || scene.id === 'done') {
    if (!run) return []
    const phase = scene.id
    return run.frames.filter(frame => frame.phase === phase).map(step => ({
      title: scene.title,
      narration: phase === 'build' ? buildNarration(step) : doneNarration(step),
      step,
    }))
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For the current input, the answer is ${run.result ? 'true' : 'false'}. ${TEXT['expected-answer']}` }]
  }
  if (edgeScenes[scene.id]) {
    return [{ title: scene.title, narration: EDGE_TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// The answer an edge example produces when its trace runs. Used by the node test and the scene visuals.
export function exampleResult(key) {
  return buildTrace(edgeExamples[key]).result
}
