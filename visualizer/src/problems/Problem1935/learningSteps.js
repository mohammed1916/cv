// Scene-to-trace mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a statement.
export const edgeExamples = {
  noBroken: { text: 'tree sun', broken: '' },
  sameKey: { text: 'red blue', broken: 'e' },
  repeatedWords: { text: 'ok ok', broken: 'x' },
  repeatedLetter: { text: 'bee aa', broken: 'b' },
  singleWord: { text: 'cat', broken: 'z' },
  absentLetters: { text: 'sky', broken: 'qxz' },
}

// Edge-case scene id -> example and the sentence that explains why that example matters.
const EDGE = {
  'edge-no-broken': { example: 'noBroken', note: 'With no broken keys, no letter can hit the broken set, so every word is typable.' },
  'edge-same-key': { example: 'sameKey', note: 'Both words contain the same broken key, so the one broken letter blocks every word.' },
  'edge-repeated-words': { example: 'repeatedWords', note: 'Repeated words are separate entries in the split, so each copy is counted on its own.' },
  'edge-repeated-letter': { example: 'repeatedLetter', note: 'A letter that appears twice in a word is still one hit, and the word is blocked once.' },
  'edge-single-word': { example: 'singleWord', note: 'A sentence with one word has no other word to compare against, so the answer is 0 or 1.' },
  'edge-absent-letters': { example: 'absentLetters', note: 'Broken letters that never appear in the text change nothing, so every word stays typable.' },
}

// The expected answer for each authored example, checked by the node test.
export const edgeAnswers = Object.fromEntries(Object.entries(edgeExamples).map(([name, example]) => [name, buildTrace(example).result]))

export function exampleFor(sceneId) {
  const entry = EDGE[sceneId]
  return entry ? edgeExamples[entry.example] : null
}

const verdictList = ({ frames }) => frames.at(-2).verdicts
  .map(v => `"${v.word}" ${v.ok ? 'is typable' : `is blocked by ${v.bad}`}`)
  .join('; ')

const FRAME_PHASES = {
  check: ['check'],
  done: ['done'],
}

const TEXT = {
  'input-output': 'The input is JSON with a text of up to 10 words separated by single spaces, and broken, a set of distinct lowercase letters. The output is how many words can be typed. A word counts only if none of its letters is broken.',
  'expected-answer': 'For the current input, the answer is the number of words with no broken letter. The visual shows that count after the last word has been checked.',
  'word-rule': 'A word is typable when none of its letters is in the broken set. One broken letter anywhere in the word is enough to block it. The example "bee" is blocked by b, while "aa" is typable.',
  'broken-set-rule': 'The broken string lists letters, not positions, and each letter appears once. Only membership matters: a letter is either broken or not. Order and repetition inside the broken string do not change the answer.',
  'chosen-strategy': 'Put the broken letters in a set, then check each word once. Each letter of a word costs one set lookup, so the whole sentence is read a single time.',
  'set-lookup': 'A set answers "is this letter broken?" in constant time. That is the only question each letter needs answered. Building the set costs one pass over at most 26 distinct letters.',
  'per-word-check': 'A word is blocked by its first broken letter, so the scan can stop early. Once one letter hits the set, the rest of that word does not change the verdict. The count only moves by one per word.',
  'count-words': 'The answer counts words, not letters. Each word adds one to the total or adds nothing. Repeated words are separate words and each one is counted by its own verdict.',
  'letter-scan': 'Without a set, each letter could be compared against the whole broken string. That is correct but repeats work for every letter. It is still fast here because the broken string has at most 26 letters.',
  'regex-filter': 'A regular expression built from the broken letters can test each word in one call. It reads cleanly, but the pattern must be built and escaped correctly. The matching rule is still the same letter membership check.',
  'bitmask': 'Each broken letter can be a bit in one integer. A word is blocked when its letter bits and the broken mask share a bit. This is quick, but the set version is easier to read in the trace.',
}

const EDGE_CAPTIONS = Object.fromEntries(Object.entries(EDGE).map(([id, { note }]) => [id, note]))

// One beat per trace frame for the implementation scenes; a narrated text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const total = run.input.text.split(' ').length
    return run.frames
      .filter(frame => phases.includes(frame.phase))
      .map((step, index) => ({ title: scene.title, narration: narrateFrame(step, total, index), step }))
  }
  const edge = EDGE[scene.id]
  if (edge) {
    const trace = buildTrace(edgeExamples[edge.example])
    return [{ title: scene.title, narration: `${edge.note} Checking the words: ${verdictList(trace)}. The answer is ${trace.result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? EDGE_CAPTIONS[scene.id] ?? scene.title }]
}

function narrateFrame(step, total, index) {
  if (step.phase === 'done') {
    return `Every word has been checked. ${step.typable} of ${total} word(s) can be typed. Return ${step.typable}.`
  }
  const last = step.verdicts[step.verdicts.length - 1]
  const verdict = last.ok
    ? `It has no broken letter, so the counter becomes ${step.typable}.`
    : `It contains the broken letter ${last.bad}, so the counter stays at ${step.typable}.`
  const next = index + 1 === total ? 'That was the last word.' : 'The loop then moves to the next word.'
  return `Word ${index + 1} of ${total} is "${last.word}". ${verdict} ${next}`
}
