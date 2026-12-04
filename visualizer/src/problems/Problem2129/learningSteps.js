// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are our own examples, not copied from any problem statement.
export const edgeExamples = {
  oneLetter: 'A I',
  twoLetters: 'IT Go',
  threeLetters: 'the CAT',
  singleWord: 'PROGRAM',
  mixedCase: 'wOrLd dAY',
  longest: 'Z'.repeat(100),
}

// Each edge-case scene names the example it shows and the reason that example matters.
export const EDGE_SCENES = {
  'edge-one-letter': { key: 'oneLetter', text: 'A one-letter word is a short word, so its capital is removed. Each single letter in this example becomes lowercase.' },
  'edge-two-letters': { key: 'twoLetters', text: 'A two-letter word is still short, so both letters are lowercased, including the first one.' },
  'edge-three-letters': { key: 'threeLetters', text: 'A three-letter word is the first length that gets a capital. Its first letter is capitalized and the rest are lowercased.' },
  'edge-single-long-word': { key: 'singleWord', text: 'A title with one long word has no other words to compare with. The word still gets the long-word rule: one capital, then lowercase.' },
  'edge-mixed-case': { key: 'mixedCase', text: 'Capitals in the middle of a word are not kept. Every letter after the first is lowercased, whatever its input case.' },
  'edge-equal-length': { key: 'threeLetters', text: 'Two words of the same length do not affect each other. Both words here have three letters, so each gets the rule independently and the lengths alone decide the result.' },
  'edge-all-short': { key: 'twoLetters', text: 'When every word is short, no word gets a capital. The whole title is lowercase, and the spaces are kept.' },
  'edge-longest': { key: 'longest', text: 'The longest title has 100 characters. The rule runs once per word, so the length of the title only changes how much work is done.' },
}

const RULE_TEXT = {
  'input-output': 'The input is a title of English words separated by single spaces, at most 100 characters. The output is the same words, with each word rewritten by its length.',
  'expected-answer': 'For each word, the answer is either all lowercase or a capital first letter followed by lowercase letters. The words keep their original order and are joined with single spaces.',
  'length-rule': 'A word of one or two letters is written entirely in lowercase. A longer word gets an uppercase first letter and lowercase for every other letter. The rule is applied to each word on its own.',
  'split-words': 'Splitting the title on spaces gives each word as its own piece. Each piece can be judged by its own length, and changing one word does not change another.',
  'length-decides': 'The length of a word decides which rule applies. Words of length one or two are lowercased entirely. Longer words keep their letters but only the first one is capitalized.',
  'rebuild-title': 'Each rewritten word goes back into its original position. Joining the pieces with single spaces restores the layout of the title.',
  'letter-scan': 'One approach walks through every character and tracks whether it starts a word. It works, but the word boundary logic is easy to get wrong at each space.',
  'regex-replace': 'A regular expression can match each word and replace it with a function that applies the length rule. It is concise, but the rule still has to be written out in the replacement function.',
  'array-rebuild': 'Another approach turns the title into an array of characters and edits the letters at each word start by index. It is correct, but it needs more index arithmetic than splitting the words.',
  'chosen-strategy': 'Split on spaces, rewrite each word by its length, and join the results. Each character is read and written once, so the work grows linearly with the length of the title.',
  split: 'Splitting the title produces the words in order. The trace has no frame for this step, so this beat describes it rather than showing a state change.',
}

// Trace phase that each implementation scene draws from.
const IMPLEMENTATION_PHASE = {
  split: 'split',
  short: 'short',
  long: 'long',
  done: 'done',
}

const PHASE_REASON = {
  short: 'A word of one or two letters is lowercased entirely, so any capital in it is removed.',
  long: 'A longer word keeps its letters, but only its first letter is capitalized and the rest are lowercased.',
  done: 'Every word has been rewritten, so joining them with single spaces gives the answer.',
}

// Returns the narrated beats for one scene. Implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const steps = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_REASON[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: RULE_TEXT[scene.id] }]
  }
  const edge = EDGE_SCENES[scene.id]
  if (edge) {
    const input = edgeExamples[edge.key]
    const { result } = buildTrace({ title: input })
    return [{ title: scene.title, narration: `${edge.text} The input "${input}" becomes "${result}".` }]
  }
  return [{ title: scene.title, narration: RULE_TEXT[scene.id] ?? scene.title }]
}
