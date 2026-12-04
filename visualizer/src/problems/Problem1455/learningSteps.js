import { buildTrace } from './algorithm.js'

// Fixed example inputs for the requirement scenes. Each scene shows one rule the solver handles differently,
// and the answer it states is checked against the trace in learningSteps.test.mjs.
export const EDGE_CASES = {
  'single-word-sentence': {
    title: 'One word only',
    input: { sentence: 'lamp', searchWord: 'la' },
    answer: 1,
    rule: 'A sentence without spaces has exactly one candidate, so the prefix either starts that word or it does not.',
  },
  'search-equals-word': {
    title: 'Search word is the whole word',
    input: { sentence: 'abc', searchWord: 'abc' },
    answer: 1,
    rule: 'A prefix may be the entire word, so an exact match still counts as a match.',
  },
  'inside-word-only': {
    title: 'Match only inside a word',
    input: { sentence: 'catalog cat', searchWord: 'log' },
    answer: -1,
    rule: 'The letters must begin at a word boundary, so letters found in the middle of a word never count.',
  },
  'search-longer-than-word': {
    title: 'Search longer than the word',
    input: { sentence: 'ab abc', searchWord: 'abcd' },
    answer: -1,
    rule: 'A prefix cannot be longer than the word it starts, so a longer search word can never match.',
  },
  'repeated-word-first-wins': {
    title: 'Repeated matching word',
    input: { sentence: 'cat cat dog', searchWord: 'ca' },
    answer: 1,
    rule: 'Several words can start with the search word, and the earliest one is the answer.',
  },
  'match-in-last-word': {
    title: 'Only the last word matches',
    input: { sentence: 'x y z', searchWord: 'z' },
    answer: 3,
    rule: 'The scan must reach the final word, and its one-based position is the number of words before it plus one.',
  },
  'no-word-matches': {
    title: 'No word matches',
    input: { sentence: 'red blue green', searchWord: 'pink' },
    answer: -1,
    rule: 'When every word is checked and none starts with the search word, the answer is -1.',
  },
  'longest-search-word': {
    title: 'Longest search word',
    input: { sentence: 'abcdefghij klm', searchWord: 'abcdefghij' },
    answer: 1,
    rule: 'The search word can be ten letters long, and it matches a word of exactly that length.',
  },
  'longest-sentence': {
    title: 'Sentence near the length limit',
    input: { sentence: Array(50).fill('a').join(' '), searchWord: 'aa' },
    answer: -1,
    rule: 'A sentence can approach 100 characters, so the scan may visit dozens of short words before it gives up.',
  },
}

// Text scenes. Each entry is the narration for one scene, written as 2 to 4 full sentences.
const TEXT = {
  'input-output': [
    'The input is a sentence of lowercase words separated by single spaces, together with a search word.',
    'The output is the one-based position of the first word that starts with the search word, or -1 when no word does.',
  ],
  'expected-result': [
    'Positions count words from 1, so the first word in the sentence is position 1.',
    'When no word begins with the search word, the answer is -1 and nothing else is returned.',
  ],
  'word-boundary-reason': [
    'A word begins after a space or at the start of the sentence, and the search word must begin exactly there.',
    'If the comparison were allowed to start in the middle of a word, letters from inside "catalog" could match "log" even though no word starts with it.',
  ],
  'scan-in-order-reason': [
    'Scanning from left to right visits positions in increasing order.',
    'The first position that qualifies is therefore the smallest one, and reading in order is what makes that claim safe.',
  ],
  'first-match-reason': [
    'The problem asks for the earliest position, so the first word that qualifies already is the answer.',
    'No later word can change that answer, which means the scan can stop at the first hit and skip the rest of the sentence.',
  ],
  'alt-letter-by-letter': [
    'Brute force can compare the search word letter by letter against every word, without a built-in prefix test.',
    'Each word costs up to the search length in comparisons, and the search word is at most ten letters, so the total work is still linear in the number of characters but with a larger constant.',
  ],
  'alt-collect-then-min': [
    'Another approach collects every matching position and returns the smallest one.',
    'It always reads the whole sentence and keeps a list of matches, so it does more work than the early-stop scan and uses extra space for the list.',
  ],
  'alt-regex-search': [
    'A regular expression can anchor the search word to the start of a word and report the first match.',
    'It is short to write, but it hides the scan, compiles a new pattern for each query, and is harder to explain step by step.',
  ],
  'chosen-scan-stop': [
    'The chosen method splits the sentence and calls startsWith on each word in order, returning at the first match.',
    'It runs in time linear in the number of characters and stops early, and it reads as directly as the problem statement.',
  ],
}

const IMPLEMENTATION = {
  'impl-start': { phase: 'start', lead: 'The sentence is split at each space, which keeps the words in their original order.' },
  'impl-inspect': { phase: 'inspect', lead: 'Each word is tested with startsWith, and a word that fails the test leads to the next one.' },
  'impl-update': { phase: 'update', lead: 'The first word that passes fixes the answer as its index plus one.' },
  'impl-done': { phase: 'done', lead: 'The function returns that position, or -1 if the scan finished without a match.' },
}

const SCENE_KIND = Object.fromEntries(Object.entries(IMPLEMENTATION).map(([id, { phase }]) => [id, phase]))

export function edgeRun(sceneId) {
  const edge = EDGE_CASES[sceneId]
  return edge ? buildTrace(edge.input) : null
}

// Beats for one scene. Every scene returns at least one beat, so the journey never skips it.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) {
    const edge = EDGE_CASES[id]
    const trace = buildTrace(edge.input)
    const narration = [
      edge.rule,
      `For the sentence "${edge.input.sentence}" and the search word "${edge.input.searchWord}", the scan checks ${trace.frames.filter(f => f.phase === 'inspect').length} word(s).`,
      `The answer is ${trace.result}.`,
    ].join(' ')
    return [{ title: scene.title, narration, step: null }]
  }
  if (SCENE_KIND[id]) {
    const phase = SCENE_KIND[id]
    const steps = (run?.frames ?? []).filter(f => f.phase === phase)
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${IMPLEMENTATION[id].lead} ${step.message}`,
        step,
      }))
    }
    return [{ title: scene.title, narration: `${IMPLEMENTATION[id].lead} This step does not run for the current input.`, step: null }]
  }
  const lines = TEXT[id] ?? [scene.title]
  return [{ title: scene.title, narration: lines.join(' '), step: null }]
}
