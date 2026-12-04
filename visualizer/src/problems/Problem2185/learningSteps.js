// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the edge-case scenes. They are written for teaching, not copied from any problem statement.
// Each entry is a words list and a prefix; the expected answers are checked in learningSteps.test.mjs.
export const edgeExamples = {
  prefixLonger: { words: ['ab', 'abc'], pref: 'abc' },
  internalFragment: { words: ['xcat', 'cat', 'catalog'], pref: 'cat' },
  duplicates: { words: ['ab', 'ab', 'ac'], pref: 'ab' },
  single: { words: ['cat'], pref: 'ca' },
  noMatch: { words: ['win', 'loops'], pref: 'code' },
  allMatch: { words: ['pay', 'pact', 'pun'], pref: 'p' },
}

// Each edge case names the example that shows it. The exact-word case reuses prefixLonger, whose last word equals the prefix.
const EDGE = {
  'edge-prefix-longer': { example: 'prefixLonger', text: 'A word shorter than the prefix cannot start with it. "ab" is shorter than "abc", so it is not counted. The check fails on its own without any special case.' },
  'edge-exact-word': { example: 'prefixLonger', text: 'A word equal to the prefix starts with the prefix. "abc" matches "abc" exactly, so it counts. Only the first pref length letters are compared.' },
  'edge-internal-fragment': { example: 'internalFragment', text: 'The prefix must sit at the start of the word. "xcat" contains "cat", but not at the start, so it is not counted. Only "cat" and "catalog" count.' },
  'edge-duplicates': { example: 'duplicates', text: 'Each occurrence in the list is a separate word. The two copies of "ab" both count, so the answer is 2. Duplicates are not merged.' },
  'edge-single-word': { example: 'single', text: 'A list with one word needs only one check. "cat" starts with "ca", so the answer is 1.' },
  'edge-no-match': { example: 'noMatch', text: 'When no word starts with the prefix, the count stays at zero. Neither "win" nor "loops" begins with "code", so the answer is 0.' },
  'edge-all-match': { example: 'allMatch', text: 'Every word can start with the prefix, so every word is counted. All three words begin with "p", so the answer is 3.' },
  'edge-single-letter': { example: 'allMatch', text: 'A one-letter prefix compares only the first letter of each word. The same words are compared against "p" here, so the first letter alone decides each count.' },
}

const TEXT = {
  'input-output': 'The input is a list of lowercase words and a lowercase prefix. The output is the number of words that begin with that prefix.',
  'expected-answer': 'Each word either begins with the prefix or it does not. The answer is the number of words that do.',
  'prefix-rule': 'A word counts when its first pref.length letters equal the prefix. Letters after the prefix do not matter. Duplicate words are counted each time they appear.',
  'compare-from-left': 'Start at the first letter of each word and compare it with the first letter of the prefix. Only the leading letters are relevant to the rule.',
  'stop-at-mismatch': 'As soon as one letter differs from the prefix, that word cannot count. There is no need to look at the rest of it.',
  'count-every-hit': 'Each word that passes the check adds one to the answer. The answer is a count, not a list of matching words.',
  'slice-each-word': 'Take the first pref.length letters of each word and compare that slice with the prefix. A short word yields a shorter slice that cannot be equal.',
  'character-loop': 'Walk through the prefix one letter at a time against the word. Stop on the first mismatch, or count the word when every prefix letter matched.',
  'builtin-startswith': 'Many languages have a built-in starts-with test that does the same comparison. It is correct here, but the steps behind it are hidden.',
  'chosen-strategy': 'Slice each word to the prefix length and compare it with the prefix. Keep one counter and add one for each match. This is one pass over the words.',
  'init-count': 'The answer starts at zero before any word is checked. This is the value the result is built from.',
  'return-count': 'After every word has been checked, the counter holds the answer. The function returns it.',
}

// Trace phase(s) that each implementation scene draws from.
const FRAME_PHASES = {
  'init-count': ['start'],
  'scan-words': ['scan'],
  'return-count': ['done'],
}

const PHASE_TEXT = {
  start: 'The counter starts at zero.',
  scan: 'This word is compared with the prefix by slicing its leading letters.',
  done: 'Every word has been checked, so the counter is the answer.',
}

// Beats for one scene. Requirement and explanation scenes give one narrated beat; implementation scenes give one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const phases = FRAME_PHASES[id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({
      title: scene.title,
      narration: `${PHASE_TEXT[step.phase] ?? ''} ${step.message}`.trim(),
      step,
    }))
    return [{ title: scene.title, narration: `${scene.title}. This part of the trace does not run for the current input.` }]
  }
  if (EDGE[id]) return [{ title: scene.title, narration: EDGE[id].text }]
  if (id === 'prefix-rule' || TEXT[id]) return [{ title: scene.title, narration: TEXT[id] ?? '' }]
  return [{ title: scene.title, narration: scene.title }]
}

// Used by the test and the scene file to confirm each edge example produces the answer its scene describes.
export function exampleAnswer(example) {
  return buildTrace(example).result
}
