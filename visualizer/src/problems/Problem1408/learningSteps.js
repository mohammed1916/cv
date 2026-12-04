// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
// `answer` is what the solver must return for `words`; the tests check it against buildTrace.
export const edgeExamples = {
  noMatch: { words: ['cat', 'dog', 'fish'], answer: [] },
  lone: { words: ['solo'], answer: [] },
  lengths: { words: ['x', 'xy', 'xyz', 'wxyz'], answer: ['x', 'xy', 'xyz'] },
  equalLength: { words: ['ab', 'cd', 'ef'], answer: [] },
  oneContainer: { words: ['an', 'ban', 'man', 'nan'], answer: ['an'] },
  positions: { words: ['ab', 'zab', 'abz', 'zabz'], answer: ['ab', 'zab', 'abz'] },
  maxLength: { words: ['abcdefghijkl', 'abcdefghijk', 'l'], answer: ['abcdefghijk', 'l'] },
}

// Words that the pairwise check records, in the order it records them, for a given word list.
export function containedWords(words) {
  const answer = []
  for (let i = 0; i < words.length; i++) {
    for (let j = 0; j < words.length; j++) {
      if (i !== j && words[j].includes(words[i])) { answer.push(words[i]); break }
    }
  }
  return answer
}

// Implementation scenes map to the trace frame phases produced by buildTrace.
const FRAME_PHASES = {
  'start-answer': ['start'],
  'compare-pairs': ['compare'],
  'record-match': ['found'],
  'return-answer': ['done'],
}

const IMPLEMENTATION_LEAD = {
  'start-answer': 'The run begins with an empty answer and no pair under test.',
  'compare-pairs': 'Each pair check asks one question and records its verdict.',
  'record-match': 'A yes verdict records the word once and ends its row early.',
  'return-answer': 'When every row is finished, the answer is returned in input order.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of one to ten distinct lowercase words, each up to twelve letters long. The output is the list of words that sit inside a different word of that array. The output keeps the input order.',
  'expected-answer': 'Each word either joins the answer or stays out of it. A word joins only when at least one other word contains it. The answer keeps the input order.',
  'substring-rule': 'A word qualifies when it appears anywhere inside a different word, at the start, the middle or the end. Only containment matters, not the position. Here ash sits inside flash, so ash qualifies.',
  'distinct-rule': 'A word is never tested against itself, because every word contains itself. The comparison always uses two different entries of the list. Skipping the self pair is what keeps the rule meaningful.',
  'edge-no-match': 'No word in this list sits inside another, so every pair check answers no. The answer stays empty. An empty answer is a valid result, not an error.',
  'edge-lone-word': 'With one word there is no other word to contain it, so its only pair is itself, which the solver skips. The answer is the empty list. This is the trivial answer for the smallest allowed input.',
  'edge-several-lengths': 'Words of lengths one to four can all take part in a match. Each shorter word is recorded when it sits inside a longer word. The answer keeps every contained word once, in input order.',
  'edge-equal-length': 'Two different words of the same length can never contain one another, because a containing word of equal length would have to be identical. Equal-length words therefore never match. This list gives an empty answer.',
  'edge-one-container': 'The word an sits inside three longer words, but it is recorded only once. The solver stops its inner loop at the first container it finds. The answer lists an a single time.',
  'edge-positions': 'A containing word can hold the shorter word at its start, in its middle or at its end. Here ab is at the end of zab, zab is at the start of zabz, and abz is in the middle of zabz. Every one of these matches is recorded.',
  'edge-max-length': 'This list uses the longest allowed word, twelve letters, together with a single letter. The twelve-letter word contains the eleven-letter word and the single letter, so both are recorded. The answer keeps the input order.',
  'pair-check': 'Take one word and test it against every other word in the list. Each test asks one question: does this word appear inside that one? The verdicts for one word decide whether it joins the answer.',
  'stop-early': 'Once one containing word is found, the word is already recorded. Checking the remaining words would not change the answer for that word. So the inner loop stops at the first match.',
  'why-direction': 'The question asks for words that sit inside another word, so the test is whether the shorter word is inside the longer one. Testing the other way round would ask a different question about the longer word. That is why the call is words[j].includes(words[i]).',
  'pairwise': 'Check every ordered pair of distinct words with a built-in substring test. The cost is about n squared pairs, each costing up to L steps for words of length L. The code is short, and this is fast enough for ten words of twelve letters.',
  'manual-scan': 'Compare the words letter by letter, sliding the shorter word across the longer one. Each start position can take up to L steps, so one pair can cost L squared. The total is about n squared times L squared, which is slower and longer to write than the built-in test.',
  'substring-set': 'Collect every proper substring of every word, skipping the whole word itself, into one set. Building the set costs about n times L squared steps, and each membership check is quick. It scales better for large inputs, but it needs extra memory and a longer explanation, so it is not chosen here.',
  'chosen-strategy': 'The pairwise built-in check is chosen because the input is tiny and the code stays clear. Its pair loops match the trace one for one. At the limit of ten words, its cost stays small.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const lead = IMPLEMENTATION_LEAD[scene.id]
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${lead} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${lead} No pair in this input matches, so this step records nothing. The answer stays empty.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
