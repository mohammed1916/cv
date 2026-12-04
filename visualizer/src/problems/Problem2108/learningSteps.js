// Scene-to-frame mapping for the guided story of problem 2108. Kept free of JSX so the node test can import it directly.

// Fixed teaching examples. They are authored for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: ['q'],
  evenLength: ['ab', 'abba', 'c'],
  oddCenter: ['abcba'],
  lateMismatch: ['abcda', 'xyx'],
  none: ['ab', 'cd'],
  repeated: ['aa', 'aa'],
}

// Trace frames carry a phase (word, compare, found, reject, done). A frame may also carry a kind; it is preferred when present.
const IMPLEMENTATION_LEAD = {
  word: 'The loop takes the next word in input order, and both pointers start at its ends.',
  compare: 'Both pointers look at letters that must match for the word to be a palindrome.',
  found: 'The pointers have met or crossed, so every symmetric pair matched.',
  reject: 'One symmetric pair differs, so this word cannot be a palindrome.',
  done: 'The search has finished, and the returned value is the answer.',
}
const IMPLEMENTATION_TAIL = {
  word: 'Each word is checked independently before the next one is considered.',
  compare: 'A match moves both pointers one step inward until they meet.',
  found: 'Because this is the first palindrome in input order, the search stops here.',
  reject: 'The loop then moves on to the next word in the array.',
  done: 'If no word passed, the empty string is returned instead.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 12 lowercase words, each 1 to 12 letters long. The output is the first word that reads the same forwards and backwards. If no word does, the output is an empty string.',
  'expected-answer': 'For the current input, the answer is the first palindrome in input order. Words after the first palindrome do not affect the result.',
  'palindrome-rule': 'A palindrome reads the same forwards and backwards. Each letter must equal the letter at the mirrored position. A word of length one is always a palindrome.',
  'edge-one-letter-word': 'A word with one letter has no pairs to compare, so it qualifies immediately. Here the only word is a palindrome, so it is the answer.',
  'edge-even-length': 'An even-length word has pairs that all need to match. The first word fails at its first pair, and the second word matches every pair, so it becomes the answer.',
  'edge-odd-center': 'In an odd-length word the middle letter pairs with itself and needs no comparison. The pairs around it are checked, and the word passes.',
  'edge-first-pair-mismatch': 'When the outer letters already differ, the word is rejected after one comparison. The rest of that word is never read.',
  'edge-late-mismatch': 'A word can match several outer pairs and still fail deeper inside. Here the first word matches the outer pair but fails the next one, so the second word is the answer.',
  'edge-no-palindrome': 'When no word reads the same both ways, every word is rejected and the answer is an empty string. The search has to look at every word before it can conclude that.',
  'edge-repeated-word': 'Equal words can both be palindromes. The answer is the first of them in input order, so later repeats do not change the result.',
  'edge-empty-input': 'The problem needs at least one word. The visualizer rejects an empty array before any step runs, so there is no word to check.',
  'two-ends': 'Reading from both ends means each comparison uses one letter from the front and one from the back. Each step narrows the remaining middle part of the word. The word is a palindrome if the pointers meet without a mismatch.',
  'stop-at-mismatch': 'A single mismatched pair proves the word is not a palindrome. There is no need to check the remaining pairs for that word. The search then moves on to the next word.',
  'first-in-order': 'The problem asks for the first palindrome in input order. Scanning in that order and stopping at the first hit gives the correct answer without looking at later words.',
  'reverse-copy': 'One alternative builds the reversed word and compares it with the original. This is correct and easy to read. It uses extra space proportional to the word length.',
  'check-all-pairs': 'Another option checks every symmetric pair even after a mismatch. The result is still correct, but the extra comparisons are wasted work once a pair fails.',
  'check-every-word': 'A third option tests every word first and then picks the first palindrome. It returns the same answer, but it does extra work on words after the answer.',
  'chosen-strategy': 'Check each word from both ends and stop at its first mismatch. Return the first word that passes every pair. Each word is read only as far as its first mismatch or its middle.',
}

// Implementation beats are built from the trace frames: a lead sentence, the frame message, and a closing sentence.
export function getLearningSteps({ scene, run }) {
  if (['word', 'compare', 'found', 'reject', 'done'].includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => (frame.kind ?? frame.phase) === scene.id)
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: [IMPLEMENTATION_LEAD[scene.id], step.message, IMPLEMENTATION_TAIL[scene.id]].filter(Boolean).join(' '),
        step,
      }))
    }
    return [{ title: scene.title, narration: `${scene.title}. This phase does not occur for the current input.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
