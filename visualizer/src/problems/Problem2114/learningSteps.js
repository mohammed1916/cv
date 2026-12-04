// Scene-to-trace mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching examples for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: ['a'],
  ties: ['ab cd', 'ef gh', 'ij'],
  laterMax: ['a', 'b c d e', 'f g'],
  firstMax: ['p q r', 's t', 'u v w'],
  maxLength: ['aaa bbb ccc ddd eee fff ggg hhh iii jjj'],
  manySentences: ['x', 'y', 'z', 'x', 'y', 'z', 'x', 'y', 'z', 'x', 'y', 'z'],
}

// Scenes that show a fixed authored example, with the sentence about its outcome.
const EXAMPLE_SCENES = {
  'edge-one-word': { example: 'single', text: 'A single word is still a complete sentence. It has one word, so the answer is that one count.' },
  'edge-ties': { example: 'ties', text: 'Two sentences can share the largest count. The answer is the shared value, not a sum or a new count.' },
  'edge-later-max': { example: 'laterMax', text: 'The largest sentence can come last. The best count must be kept while the scan moves on, not fixed at the first sentence.' },
  'edge-first-max': { example: 'firstMax', text: 'When several sentences tie for the largest count, the count is the same whichever one is found first.' },
  'edge-max-length': { example: 'maxLength', text: 'A sentence of up to 40 characters can hold ten short words. The count is still spaces plus one.' },
  'edge-many-sentences': { example: 'manySentences', text: 'Up to twelve sentences are scanned in order. Each one is counted independently, and only the largest count survives.' },
}

// Count words in one sentence: its spaces plus one, for a single-space sentence with nonempty words.
export function wordCount(sentence) {
  return sentence.split(' ').length
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 12 lowercase sentences. The output is one number: the largest word count among those sentences.',
  'word-count-rule': 'Words are separated by single spaces, so a sentence has one more word than it has spaces. Counting spaces and adding one gives the word count of each sentence.',
  'edge-spacing': 'Sentences use single spaces between nonempty words. The visualizer rejects double spaces and empty words before any step runs, so every count is exact.',
  'edge-empty': 'The problem needs at least one sentence. The visualizer rejects an empty array before any step runs, so there is no largest count to report.',
  'spaces-are-gaps': 'Each space separates two words. A sentence with no spaces is one word, and every further space adds one more word.',
  'keep-best': 'The answer is the largest count, so the scan only needs the best value so far. A new sentence replaces it only when its count is strictly larger.',
  'one-pass': 'Each sentence is read once, and its count is compared as soon as it is known. No sentence has to be revisited.',
  'split-length': 'Splitting each sentence on spaces produces its words, and the length of that list is the word count. It is clear, but it builds a new list for every sentence.',
  'count-spaces': 'Scanning for spaces and adding one gives the same count without building word lists. It does the same work per character, with no list allocated.',
  'regex-words': 'A pattern can match every word, and the number of matches is the word count. It is correct for this input, but it adds the cost of a pattern engine for a simple count.',
  'chosen-strategy': 'Split or count spaces per sentence, then keep the largest count. The method is one pass over the sentences, and the answer is the maximum seen.',
}

const implementation = (scene, phases, text) => ({ scene, phases, text })

const IMPLEMENTATION = {
  'implement-count': implementation('implement-count', ['count'], 'Each sentence gets its word count here. The count is spaces plus one.'),
  'implement-best': implementation('implement-best', ['best'], 'The running best is compared with this sentence count. It changes only when the new count is larger.'),
  'implement-result': implementation('implement-result', ['done'], 'After every sentence is counted, the best value is the answer.'),
}

// Narration for the rule and edge scenes. The example outcome is taken from buildTrace so the words match the trace.
function exampleBeat(scene, example) {
  const result = buildTrace({ sentences: edgeExamples[example] }).result
  return [{ title: scene.title, narration: `${EXAMPLE_SCENES[scene.id].text} For this example the answer is ${result}.` }]
}

// One beat per trace frame for the implementation scenes; a text beat when no frame in the run matches.
export function getLearningSteps({ scene, run }) {
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    const frames = run?.frames ?? []
    const steps = frames.filter(frame => impl.phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${impl.text} ${step.why ?? ''} ${step.message}`.replace(/\s+/g, ' ').trim(), step }))
    return [{ title: scene.title, narration: impl.text }]
  }
  if (EXAMPLE_SCENES[scene.id]) return exampleBeat(scene, EXAMPLE_SCENES[scene.id].example)
  if (scene.id === 'expected-answer') {
    const result = run?.result
    const answer = result === undefined ? 'the largest count of the current input' : `${result}`
    return [{ title: scene.title, narration: `For the current input, the answer is ${answer}. It is the largest number of words in any single sentence.` }]
  }
  if (scene.id === 'word-count-rule' && run?.input?.sentences) {
    const counts = run.input.sentences.map(wordCount).join(', ')
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input the counts are ${counts}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
