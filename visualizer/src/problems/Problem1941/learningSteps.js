// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs. They are invented here, not taken from any problem statement.
export const edgeExamples = {
  extraOccurrence: 'xxyyzzz',
  oneDistinct: 'qqqqq',
  eachOnce: 'abcdef',
  equalPairs: 'mmnn',
  unequalCounts: 'pppq',
}

export function countLetters(s) {
  const count = new Map()
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1)
  return count
}

export function answerFor(s) {
  return new Set(countLetters(s).values()).size === 1
}

// Requirement and edge-case scenes. Each entry names its example, the answer the example produces, and the narration.
export const CASES = {
  'req-letters-only': {
    text: 'Only letters that actually appear in the string take part in the check. A letter that is absent has no count, so it is never compared with the others.',
  },
  'req-repeats-add': {
    s: edgeExamples.equalPairs, answer: true,
    text: 'Every repeat of a letter adds one to that letter’s count. In “mmnn”, m occurs twice and n occurs twice, so both counts are 2 and the answer is true.',
  },
  'req-absent-letters': {
    s: edgeExamples.equalPairs, answer: true,
    text: 'Letters that do not appear are not part of the comparison. “mmnn” contains only m and n, so only their two counts are compared, and the answer is true.',
  },
  'req-equal-counts': {
    s: edgeExamples.equalPairs, answer: true,
    text: 'When every letter that appears has the same count, the answer is true. The counts 2 and 2 are equal, so “mmnn” passes.',
  },
  'req-unequal-counts': {
    s: edgeExamples.unequalCounts, answer: false,
    text: 'When two letters that appear have different counts, the answer is false. In “pppq”, p occurs three times and q occurs once, so the answer is false.',
  },
  'edge-extra-occurrence': {
    s: edgeExamples.extraOccurrence, answer: false,
    text: 'One extra occurrence breaks equality. In “xxyyzzz”, x and y occur twice but z occurs three times, so the answer is false.',
  },
  'edge-one-distinct': {
    s: edgeExamples.oneDistinct, answer: true,
    text: 'With only one distinct character, there is only one count, and nothing can differ from it. “qqqqq” gives the count 5 alone, so the answer is true.',
  },
  'edge-each-once': {
    s: edgeExamples.eachOnce, answer: true,
    text: 'When every character appears exactly once, every count is 1. “abcdef” therefore has one shared count, so the answer is true.',
  },
  'intuition-count-first': {
    text: 'Counting comes first, because a letter’s count is only known after the whole string has been read. The comparison can start only once the counts are final.',
  },
  'intuition-same-count': {
    text: 'The answer is true when every present letter has the same count. So the question becomes: how many different counts are there?',
  },
  'intuition-set-of-counts': {
    text: 'A set keeps each value once. If the set of counts has exactly one value, every letter shares that count and the answer is true.',
  },
  'alt-compare-pairs': {
    text: 'One option compares every pair of present letters. It is correct, but with up to 26 letters it does many more comparisons than necessary.',
  },
  'alt-first-count': {
    text: 'Another option takes the first present letter’s count and checks every other count against it. This needs one pass after the counting is done.',
  },
  'alt-count-set': {
    text: 'A third option collects all the counts into a set and checks whether its size is 1. It reads the same as the first-count option and needs no pairwise loop.',
  },
  'selection-strategy': {
    text: 'The chosen method counts every letter, then collects the distinct counts in a set and checks that the set has exactly one value. Each letter is read once.',
  },
  'problem-input-output': {
    text: 'The input is a lowercase string of 1 to 40 letters. The output is true when every letter that appears has the same count, and false otherwise.',
  },
  'problem-expected-answer': {
    text: 'The answer depends only on the letter counts, not on the order of the letters in the string.',
  },
}

const IMPLEMENTATION = {
  'impl-count': 'count',
  'impl-compare': 'compare',
  'impl-done': 'done',
}

const IMPLEMENTATION_NOTE = {
  count: 'Only the entry for the letter just read changes. The other entries keep their values.',
  compare: 'Every count is now final, so the comparison can use the complete table.',
  done: 'The result follows from how many distinct counts were found.',
}

// Beats for one scene. Implementation scenes draw one beat per trace frame of the matching phase.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: scene.title }]
    return frames.map(step => ({
      title: scene.title,
      narration: `${step.message} ${IMPLEMENTATION_NOTE[phase]}`,
      step,
    }))
  }
  if (scene.id === 'problem-expected-answer' && run) {
    return [{ title: scene.title, narration: `For this input the answer is ${run.result ? 'true' : 'false'}. ${CASES[scene.id].text}` }]
  }
  const text = CASES[scene.id]?.text ?? scene.title
  return [{ title: scene.title, narration: text }]
}

// Used by the node test: the trace result for an authored input.
export function traceAnswer(s) {
  return buildTrace(parseInput(s)).result
}
