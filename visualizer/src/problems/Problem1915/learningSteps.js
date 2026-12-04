// Guided-story beats for Problem 1915. Pure JS (no JSX) so the node tests can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the requirement scenes (at most six). None is copied from a statement.
export const edgeExamples = {
  singleLetter: 'a',
  repeatedLetter: 'aaa',
  twoLetters: 'ab',
  distinctLetters: 'abc',
  fullAlphabet: 'abcdefghij',
  evenCounts: 'cdcd',
}

const bitOf = ch => ch.charCodeAt(0) - 97

// A substring is wonderful when at most one letter occurs an odd number of times.
export const isWonderful = text => {
  const odd = new Set()
  for (const ch of text) { if (odd.has(ch)) odd.delete(ch); else odd.add(ch) }
  return odd.size <= 1
}

// Every substring of a word, with its wonderful flag. Used by the requirement scenes to show the work.
export function substringsOf(word) {
  const rows = []
  for (let start = 0; start < word.length; start++) {
    for (let end = start + 1; end <= word.length; end++) {
      const text = word.slice(start, end)
      rows.push({ text, start, end, wonderful: isWonderful(text) })
    }
  }
  return rows
}

// Requirement scenes: one scene per edge case. Each entry names its example word (if it has one) and its narration.
const EDGE = {
  'edge-single-letter': { word: edgeExamples.singleLetter, text: [
    'A single letter is a substring of its own.',
    'Its one letter occurs an odd number of times, and one odd letter is allowed.',
  ] },
  'edge-repeated-letter': { word: edgeExamples.repeatedLetter, text: [
    'Repeated copies of one letter alternate the parity of that letter.',
    'Substrings of length one or three have one odd letter, and length two has none, so every substring qualifies.',
  ] },
  'edge-two-letters': { word: edgeExamples.twoLetters, text: [
    'Two different letters that each appear once are both odd inside the whole word.',
    'The single letters still qualify, but the whole word has two odd letters and is rejected.',
  ] },
  'edge-distinct-letters': { word: edgeExamples.distinctLetters, text: [
    'When every letter is different, any substring longer than one letter has at least two odd letters.',
    'Only the single letters qualify here.',
  ] },
  'edge-full-alphabet': { word: edgeExamples.fullAlphabet, text: [
    'The letters a to j fill all ten parity bits, which is the widest mask the solver uses.',
    'No letter repeats, so every substring longer than one letter has too many odd letters.',
  ] },
  'edge-even-counts': { word: edgeExamples.evenCounts, text: [
    'A substring is wonderful even when every one of its letters occurs an even number of times.',
    'In cdcd the c and d letters pair up, so the whole word has mask zero and counts too.',
  ] },
  'edge-empty-rejected': { word: null, text: [
    'The parser requires at least one letter.',
    'An empty word has no substrings to count, so the input is rejected before any trace starts.',
  ] },
  'edge-length-limit': { word: null, text: [
    'The visualization caps the word at sixteen letters so that the trace stays readable.',
    'A longer word is rejected by the input check; this is a display limit, not part of the counting idea.',
  ] },
}

// Example word for each requirement scene (null when the scene explains a rejected input).
export const edgeScenes = Object.fromEntries(Object.entries(EDGE).map(([id, entry]) => [id, entry.word]))

const TEXT = {
  'input-output': [
    'The input is one word of 1 to 16 letters, each from a to j.',
    'The output is how many substrings are wonderful, meaning at most one letter occurs an odd number of times.',
  ],
  'expected-answer': [
    'The expected answer is the running total after the last letter has been scanned.',
    'Every substring is counted once, so the total can be larger than the length of the word.',
  ],
  'parity-idea': [
    'A substring is wonderful when at most one letter has an odd count.',
    'Counting odd letters inside every substring one by one is slow, so the next scenes turn that check into bits.',
  ],
  'prefix-masks': [
    'Keep one bit per letter: bit k is 1 when letter k has appeared an odd number of times so far.',
    'The mask of a prefix is then a ten-bit number, and the parity of any substring is the XOR of two prefix masks.',
  ],
  'one-bit-rule': [
    'The XOR of two prefix masks shows which letters have odd counts between those two positions.',
    'No set bit means every count is even, and exactly one set bit means exactly one odd letter, so both are wonderful.',
  ],
  'check-every-substring': [
    'Check each substring by counting its letters directly.',
    'That visits about n squared substrings and counts letters in each one, so it is only useful as a reference.',
  ],
  'compare-every-prefix-pair': [
    'Compare the masks of every pair of prefixes.',
    'The answer is correct, but the number of pairs grows with the square of the word length.',
  ],
  'prefix-count-table': [
    'Store how many earlier prefixes had each mask, then look up the current mask and the ten masks one bit away.',
    'Each letter costs eleven lookups in a table of 1024 counters, so the work grows linearly with the word.',
  ],
  'chosen-strategy': [
    'Use the prefix count table: one mask per prefix, eleven lookups per letter, and a fixed table of counters.',
    'This keeps the time linear in the word length and the memory constant.',
  ],
}

const scanBeat = frame => ({
  title: `Letter ${frame.ch} at position ${frame.i + 1}`,
  step: frame,
  narration: [
    `Flip bit ${bitOf(frame.ch)} for the letter "${frame.ch}", so the prefix mask becomes ${frame.mask}.`,
    `${frame.same} earlier prefix(es) have this exact mask, which counts substrings with all-even letters, and ${frame.oneOff} differ in one bit, which counts substrings with one odd letter.`,
    `Adding ${frame.same + frame.oneOff} gives a running total of ${frame.answer}.`,
  ].join(' '),
})

const doneBeat = frame => ({
  title: 'Result',
  step: frame,
  narration: `Every end position has been counted, so the running total is final. The answer is ${frame.answer}. Each wonderful substring was counted once, at its right end.`,
})

const frameBeat = frame => (frame.phase === 'done' ? doneBeat(frame) : scanBeat(frame))

// Beats for one scene. Implementation scenes draw from trace frames with the matching phase.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return run ? run.frames.map(frameBeat) : []
  if (scene.id === 'scan' || scene.id === 'done') {
    if (!run) return []
    return run.frames.filter(frame => frame.phase === scene.id).map(frameBeat)
  }
  if (EDGE[scene.id]) {
    const { word, text } = EDGE[scene.id]
    const narration = word
      ? `${text.join(' ')} For "${word}", the answer is ${buildTrace(parseInput(word)).result}.`
      : text.join(' ')
    return [{ title: scene.title, narration }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For "${run.input.word}", the expected answer is ${run.result}. ${TEXT[scene.id][1]}` }]
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' ') }]
  return [{ title: scene.title, narration: scene.title }]
}
