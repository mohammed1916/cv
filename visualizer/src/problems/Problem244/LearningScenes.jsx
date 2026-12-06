// Guided-story scenes for Problem 244. Each implementation scene draws the trace frame for one
// code step, using the same run the walkthrough uses. The picture is the existing word strip,
// position lists and pointers from ShortestWordDistanceIiScene.
import ShortestWordDistanceIiScene from './ShortestWordDistanceIiScene'
import { buildTrace, parseInput } from './algorithm'

export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-index': frame => frame.phase === 'index',
  'impl-query': frame => frame.phase === 'query',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty index. Nothing has been read yet, so every word list is empty.',
  'impl-index': 'Read the words once, from left to right. Each position is appended to the list of its word, so every list stays in increasing order.',
  'impl-query': 'For a query, take the two lists and put one pointer on the first entry of each. The earliest occurrences are where the search begins.',
  'impl-compare': 'Look at the two pointed positions. Their gap is one candidate answer, so keep the smaller of the best gap and this gap.',
  'impl-advance': 'Move only the pointer on the smaller position. The larger one cannot get a smaller gap by waiting, because the other list only grows to the right.',
  'impl-done': 'One list has no entries left to pair, so no smaller gap can appear. Return the best gap found.',
}

// Narrative beats for the non-implementation scenes. These are written for this problem, not copied from the statement.
export const SCENE_TEXT = {
  'input-output': 'The object is built from one word list. Later, shortest(word1, word2) returns the smallest distance between an occurrence of word1 and an occurrence of word2. The two query words always differ.',
  'req-repeated-queries': 'The same index answers many queries, so it is built once in the constructor. A query only reads the two lists for its words, and never rescans the word list.',
  'intuition-sorted-merge': 'The lists are already sorted, so the closest pair can be found by walking both lists together. Advancing the smaller position is the step that skips pairs that cannot be closer.',
  'chosen-strategy': 'The index costs O(n) time and space to build. Each query walks two lists once, so it costs O(|A| + |B|) time with no extra space beyond the pointers.',
}

// Authored inputs, written for this scene set. Each one is tied to an edge scene.
export const edgeExamples = [
  { sceneId: 'edge-repeats', label: 'Repeated words: each query word occurs several times, so the walk compares several pairs', input: '[["oak","pine","moss","oak","pine","reed","oak"],"oak","pine"]' },
  { sceneId: 'edge-tail', label: 'Single occurrences: the walk stops once one list has no entries left', input: '[["reed","moss","pine","moss","oak","moss","moss"],"oak","pine"]' },
]

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (example) {
    const sample = traceFor(example.input)
    const last = sample.frames[sample.frames.length - 1]
    return [{ title: scene.title, narration: `${example.label}. The answer for this example is ${sample.result}.`, frame: last, run: sample }]
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function StaticScene({ run }) {
  if (!run) return null
  return <p>Words: <output>{run.input.words.join(', ')}</output>. Query: <output>{run.input.word1}</output> and <output>{run.input.word2}</output>.</p>
}

export default function LearningScenes({ scene, beat, run }) {
  if (IMPLEMENTATION_FILTERS[scene.id] && beat?.frame) {
    return <ShortestWordDistanceIiScene run={run} step={beat.frame} />
  }
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (example && beat?.frame && beat.run) {
    return <>
      <p><strong>{example.label}</strong></p>
      <ShortestWordDistanceIiScene run={beat.run} step={beat.frame} />
    </>
  }
  return <StaticScene run={run} />
}
