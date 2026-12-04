// Scene-to-beat mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  single: { s: 'A', spaces: [0] },
  leading: { s: 'Hello', spaces: [0] },
  lastLetter: { s: 'Hello', spaces: [4] },
  adjacent: { s: 'abcdef', spaces: [1, 2, 3] },
  everyPosition: { s: 'abc', spaces: [0, 1, 2] },
  oneGap: { s: 'abcdef', spaces: [3] },
}

// Expected answers for the examples above, checked by the node test against buildTrace.
export const edgeAnswers = {
  single: ' A',
  leading: ' Hello',
  lastLetter: 'Hell o',
  adjacent: 'a b c def',
  everyPosition: ' a b c',
  oneGap: 'abc def',
}

const TEXT = {
  'input-output': 'The input is a string of English letters and a strictly increasing list of indices inside it. The output is the same letters with one space inserted before each listed index.',
  'expected-answer': 'For the current input, each listed index starts a new part of the output. The answer is those parts joined by single spaces.',
  'space-rule': 'Each listed index places one space before the letter at that index. The indices always refer to the original string, so the letters themselves never move.',
  'edge-strict-order': 'The indices must be strictly increasing, so a repeated or out-of-order index is rejected by the input check. Each index must also lie inside the string.',
  'edge-length-limits': 'The string has between 1 and 30 letters, and the list has between 1 and as many indices as the string has letters. An empty list is rejected rather than treated as a special case.',
  'cuts-are-slices': 'Each index is a cut. The cuts split the string into slices, and each slice is copied once. Adding a space in front of each slice after the first gives the answer.',
  'original-indices': 'Every index refers to the original string, so inserting a space early must not move the later indices. Keeping a separate pointer into the sorted list avoids that shift.',
  'join-once': 'Collecting the parts in a list and joining them once with single spaces avoids repeated string concatenation. The output is built in one final step.',
  'insert-in-place': 'Inserting a space directly into the string shifts every later character. Repeating that for each index costs time proportional to the string length times the number of spaces.',
  'scan-letters': 'Walking each letter and checking whether its index is in a set of cuts also works. It needs an extra set and a lookup per letter, but it is correct for the same reasons.',
  'slice-between-cuts': 'The cuts are already sorted, so one pass can copy each slice between neighbouring cuts. The work is linear in the string length plus the number of cuts.',
  'chosen-strategy': 'Slice between sorted cuts and join once. Each letter is copied exactly once, so the time is linear in the string length plus the number of spaces.',
}

const EXAMPLE_SCENE = {
  'edge-single-letter': 'single',
  'edge-leading-space': 'leading',
  'edge-last-letter': 'lastLetter',
  'edge-adjacent-spaces': 'adjacent',
  'edge-every-position': 'everyPosition',
  'edge-one-gap': 'oneGap',
}

const IMPLEMENTATION = {
  'copy-slice': 'slice',
  'insert-space': 'space',
  'copy-tail': 'tail',
  'return-result': 'done',
}

const PHASE_WHY = {
  slice: 'The slice runs from the previous cut up to the next cut, and the letter at the cut is not part of it.',
  space: 'The space goes in front of the letter at the cut, so that letter begins the next part.',
  tail: 'After the last cut, the remaining letters form the final part.',
  done: 'Joining the parts with single spaces gives the answer.',
}

function exampleBeat(scene) {
  const key = EXAMPLE_SCENE[scene.id]
  const { s, spaces } = edgeExamples[key]
  const result = buildTrace({ s, spaces }).result
  return [{ title: scene.title, narration: `${TEXT[scene.id] ?? ''} For "${s}" with indices ${spaces.join(', ')}, the answer is "${result}".`.trim() }]
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) {
    const phase = IMPLEMENTATION[scene.id]
    const steps = run ? run.frames.filter(frame => frame.kind === phase || frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_WHY[phase] }]
  }
  if (EXAMPLE_SCENE[scene.id]) return exampleBeat(scene)
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
