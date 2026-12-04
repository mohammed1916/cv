// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: { s: 'q', queryCharacters: 'w', queryIndices: [0] },
  sameLetter: { s: 'eeee', queryCharacters: 'e', queryIndices: [2] },
  join: { s: 'aba', queryCharacters: 'a', queryIndices: [1] },
  split: { s: 'ccccc', queryCharacters: 'dc', queryIndices: [2, 2] },
  shrink: { s: 'aaab', queryCharacters: 'b', queryIndices: [1] },
  tie: { s: 'xxyyzz', queryCharacters: 'x', queryIndices: [5] },
}

const answersOf = spec => buildTrace(spec).result.join(', ')

const PHASE_OF_SCENE = { 'update-query': 'query', 'scan-runs': 'scan', 'collect-answer': 'done' }

// Narration for one trace frame. Each is two to four sentences, using the frame's own values.
export function narrateFrame(step) {
  if (step.phase === 'query') {
    if (step.index < 0) return 'The string is copied into a list of characters, so a single position can change without rebuilding the text. No query has been applied yet. The queries will run in the order given.'
    return `Query ${step.q} replaces the character at position ${step.changed} with ${step.queryCharacters[step.q]}. Only that one position changes, so only runs that touch it can change length. Every other character keeps its place and its run.`
  }
  if (step.phase === 'scan') {
    return `The scan walks the whole updated string and restarts the run length whenever a letter differs from its left neighbour. After query ${step.q}, the longest run is ${step.best}. That number becomes answer ${step.q}.`
  }
  return `Every query has an answer, so the list is complete: ${step.result.join(', ')}. The answers are returned in query order.`
}

const TEXT = {
  'input-output': () => 'The input is a JSON object with the string s, the replacement letters queryCharacters, and the positions queryIndices. Each query pairs one letter with one position, and the queries are applied in order. The output is a list with one answer per query.',
  'expected-answer': run => `For this input the answers are ${run ? run.result.join(', ') : answersOf(edgeExamples.join)}. Each answer is read after its own query, so later answers see earlier changes.`,
  'update-rule': () => 'Each query replaces one character, then asks for the longest run after that change. A run is a maximal block of equal neighbours, so the answer is the longest such block in the current string. The answers come back in query order.',
  'edge-same-letter': () => `Replacing a letter with the same letter changes nothing, so the string stays the same. In this example the string is eeee and position 2 is set to e again. The answer is ${answersOf(edgeExamples.sameLetter)}, the full length of the run.`,
  'edge-single-character': () => `A one-character string has one run, and that run has length one. In this example the only character is replaced by w, so the answer is ${answersOf(edgeExamples.single)}. No run can be shorter than one.`,
  'edge-join-runs': () => `The string aba has two single-letter runs separated by b. Replacing the separator b with a joins the three letters into one run. The answer is ${answersOf(edgeExamples.join)}, so two runs became one.`,
  'edge-split-run': () => `The string ccccc is one run of five. Setting position 2 to d breaks it into cc, d and cc. The second query sets the same position back to c, so the run is whole again and the answers are ${answersOf(edgeExamples.split)}.`,
  'edge-shrink-run': () => `The string aaab has a run of three a letters. Setting position 1 to b gives abab, where every run has length one. The longest run shrinks, and the answer is ${answersOf(edgeExamples.shrink)}.`,
  'edge-tie-runs': () => `The string xxyyzz has three runs, each of length two. Setting position 5 to x leaves two runs of length two and splits the last run. Several runs can share the longest length, and the answer is still that length: ${answersOf(edgeExamples.tie)}.`,
  'edge-repeated-index': () => `Position 2 changes twice in one example, so the second query reads the string left by the first. The first change to d gives one answer, and the second change back to c gives the next. Queries are applied in order, and each one sees the result of the one before. The answers are ${answersOf(edgeExamples.split)}.`,
  'edge-all-same': () => `A string made of one letter is a single run that covers every position. In this example eeee is one run of length four, and it stays that way after the update. The answer is the length of the whole string, ${answersOf(edgeExamples.sameLetter)}.`,
  'one-spot-changes': () => 'A query changes exactly one character, so most of the string is unchanged. Only runs that touch that position can grow, shrink, split or join. The rest of the string keeps the runs it already had.',
  'runs-are-blocks': () => 'A run is a maximal block of equal neighbours, such as the bb in abbbc. The longest run is the largest of these blocks. Thinking in blocks turns the question into comparing block lengths.',
  'rescan-after-change': () => 'After a change, the simplest correct method walks the string once and measures every run again. Its cost grows with the length of the string. This visual uses that method so each run stays easy to see.',
  'check-every-substring': () => 'One approach tests every substring and keeps the longest one made of a single letter. It is correct, but the work grows with the square of the length for each query. It is useful as a check on short strings.',
  'full-rescan': () => 'Rescanning the whole string after each query reads each run from left to right. It is simple and correct, and it costs one pass per query. The cost stays the same even when the change touches only one character.',
  'segment-tree-nodes': () => 'A segment tree stores, for each range, its prefix run, suffix run and best run. One replacement only recomputes the nodes on the path to its leaf. That makes each query take time logarithmic in the length of the string.',
  'chosen-strategy': () => 'This visual uses the full rescan, because it shows every run clearly for each query. The input limits here are small, so the cost is easy to follow. The segment tree is the faster method for long strings, and the approaches panel describes it.',
}

// One beat per frame for the trace scenes; a text beat for the others.
export function getLearningSteps({ scene, run }) {
  const phase = scene.phase ?? PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames.filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  const text = TEXT[scene.id]
  return [{ title: scene.title, narration: text ? text(run) : scene.title }]
}
