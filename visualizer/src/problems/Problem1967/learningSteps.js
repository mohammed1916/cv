// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Teaching inputs authored for this visualizer. They are not copied from any problem statement.
export const edgeExamples = {
  duplicates: { patterns: ['ab', 'ab'], word: 'abab' },
  tooLong: { patterns: ['abcd', 'ab'], word: 'abc' },
  wholeWord: { patterns: ['xyz'], word: 'xyz' },
  repeated: { patterns: ['aa'], word: 'aaaa' },
  subsequence: { patterns: ['ac'], word: 'abc' },
  singleLetter: { patterns: ['q', 'w'], word: 'qz' },
}

const EDGE_TEXT = {
  'edge-duplicates': ['key:duplicates', 'Each entry in patterns is counted on its own, so a repeated pattern adds once for every entry.'],
  'edge-too-long': ['key:tooLong', 'A pattern longer than the word cannot be a substring, so it is never counted.'],
  'edge-whole-word': ['key:wholeWord', 'A pattern equal to the whole word is a substring, because a string contains itself.'],
  'edge-repeated': ['key:repeated', 'A pattern may occur many times in the word, but each entry adds at most one to the count.'],
  'edge-subsequence': ['key:subsequence', 'Letters in the right order are not enough; the pattern must appear as one contiguous block.'],
  'edge-single-letter': ['key:singleLetter', 'A one-letter pattern counts when that letter appears anywhere in the word.'],
  'edge-no-match': ['key:subsequence', 'When no entry occurs in the word, the count stays at zero. The subsequence example below shows that outcome.'],
  'edge-input-limits': [null, 'The parser accepts 1 to 8 patterns of lowercase letters and a word of 1 to 30 lowercase letters. Other sizes are rejected before any step runs.'],
}

const TEXT = {
  'input-output': 'The input is a JSON object with a list of patterns and one word. The output is how many patterns appear in the word as a substring.',
  'expected-answer': 'The answer is a single whole number from zero up to the number of patterns. Each pattern adds at most one to it.',
  'contiguous-test': 'A pattern counts only when its letters sit side by side inside the word. A substring is a contiguous block, so gaps break it.',
  'independent-checks': 'Each pattern is decided on its own, so the total is a sum of yes-or-no answers. The checks do not affect one another.',
  'fixed-word': 'The word never changes while the patterns are checked. Only the pattern changes from one check to the next.',
  'naive-scan': 'One way is to try every start position in the word and compare the pattern letter by letter. It is correct, and the work grows with the word length times the pattern length.',
  'library-search': 'Most languages provide a substring test, and it is the same contiguous check. This visualizer uses that test for each pattern.',
  'shared-automaton': 'A matcher can be built once for the word and then reused for all patterns. It is faster for many patterns, but far more code for these small limits.',
  'chosen-strategy': 'Check each pattern with a substring test and add one for each hit. The inputs are small, so this direct test is clear and sufficient.',
}

const describe = input => `patterns ${JSON.stringify(input.patterns)} and word "${input.word}"`

function edgeBeat(scene) {
  const [key, text] = EDGE_TEXT[scene.id]
  if (!key) return [{ title: scene.title, narration: text }]
  const input = edgeExamples[key.slice(4)]
  const answer = buildTrace(input).result
  return [{ title: scene.title, narration: `${text} For ${describe(input)}, the answer is ${answer}.` }]
}

// Implementation beats: one per trace frame whose phase matches the scene id.
function frameBeats(scene, run) {
  if (!run) return []
  return run.frames.filter(frame => frame.phase === scene.id).map(step => {
    if (step.phase === 'check') {
      const current = step.checks[step.checks.length - 1].pattern
      return { title: scene.title, step, narration: `Pattern "${current}" is checked against "${step.word}". ${step.message} Found so far: ${step.found}.` }
    }
    return { title: scene.title, step, narration: `Every pattern has been checked. ${step.message} That count is the answer.` }
  })
}

// One beat per scene. Edge-case scenes use authored examples; implementation scenes use trace frames.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'check' || scene.id === 'done') return frameBeats(scene, run)
  if (scene.id === 'input-output' && run) return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input, the word is "${run.input.word}" and there are ${run.input.patterns.length} patterns.` }]
  if (EDGE_TEXT[scene.id]) return edgeBeat(scene)
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
