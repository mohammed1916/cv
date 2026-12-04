// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Implementation scenes filter the trace frames by their `phase` and `kind`; every other scene is authored text.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are our own sample data, not statement examples.
export const edgeExamples = {
  single: { text: 'b', pattern: 'ab' },
  none: { text: 'opqr', pattern: 'ab' },
  sameLetter: { text: 'aba', pattern: 'aa' },
  onlyFirst: { text: 'mama', pattern: 'ab' },
  onlySecond: { text: 'bbc', pattern: 'ab' },
  tie: { text: 'ba', pattern: 'ab' },
}

// Implementation scenes, one per trace phase step: scan (start, pair, record), extra, result.
const IMPLEMENTATION = {
  'impl-scan-start': { phase: 'scan', kind: 'init', empty: 'The scan always starts, so this step always runs.' },
  'impl-scan-pair': { phase: 'scan', kind: 'pair', empty: 'No later second letter has an earlier first letter in this text, so no pair is added.' },
  'impl-scan-record': { phase: 'scan', kind: 'record', empty: 'The first pattern letter never appears in this text, so no running count changes.' },
  'impl-extra': { phase: 'extra', kind: 'extra', empty: 'The insertion options are always compared, so this step always runs.' },
  'impl-result': { phase: 'done', kind: 'done', empty: 'The result is always returned at the end.' },
}

// Narration for each text scene: two to four sentences in original wording.
const TEXT = {
  'input-output': 'The input is a text of lowercase letters and a two-letter pattern. The output is the largest number of times the pattern can appear as a subsequence after inserting exactly one lowercase letter. A subsequence keeps the pattern letters in order but may skip other letters.',
  'expected-answer': 'The answer is a single whole number. It is the count already in the text plus the better of two insertion options, so the answer is never smaller than the count already present.',
  'rule-insert-one': 'Exactly one letter must be inserted, and it may go anywhere, including the start or the end. Inserting a letter can only add subsequences, never remove them, so the job is to choose the single best letter and position.',
  'edge-single-letter': 'A text with one letter has no pair inside it yet. Inserting a letter can still create a pair, so the answer is the better of the two options. For this example, b with pattern ab gives 1.',
  'edge-empty-text': 'The text must have at least one letter, so an empty text is rejected by the input check before any step runs. There is nothing to count, so the visualizer does not start a trace.',
  'edge-no-pattern-letters': 'If neither pattern letter appears in the text, no pair exists and neither insertion option adds anything. The answer is 0 for this example. One inserted letter still cannot form a pair by itself.',
  'edge-same-letter-pattern': 'When both pattern letters are equal, a pair needs two different positions holding that letter. Each position is used only once as the second letter, so the count of earlier letters is the right count to add. For aba with pattern aa, the answer is 3.',
  'edge-only-first-letters': 'When the text has only the first pattern letter, the best insertion is the second pattern letter at the end. Each existing first letter then pairs with it. For mama with pattern ab, the answer is 2.',
  'edge-only-second-letters': 'When the text has only the second pattern letter, the best insertion is the first pattern letter at the start. It pairs with every existing second letter. For bbc with pattern ab, the answer is 2.',
  'edge-tie-counts': 'When both pattern letters appear equally often, either insertion option adds the same amount, so the choice does not matter. For ba with pattern ab, both options add 1 and the answer is 1.',
  'edge-longest-text': 'The text is limited to 12 letters on the page, so the trace stays easy to inspect. The counting rule is the same at any length, so each position still does a single check.',
  'intuition-pairs-from-left': 'Reading the text left to right, each second pattern letter can pair with every first pattern letter seen before it. A running count of the first letter gives those pairs in one pass.',
  'intuition-two-options': 'One insertion can help in two places. Putting the first pattern letter at the start pairs it with every existing second letter, and putting the second pattern letter at the end pairs it with every existing first letter.',
  'intuition-best-option': 'The two options are independent, so the best one is simply the larger of the two gains. There is no need to try every position to find that larger gain.',
  'alt-try-every-insertion': 'A brute force tries every letter at every position and counts the pattern in each new text. It is correct, but each try recounts the whole text, so the work is far larger than the text length.',
  'alt-recount-each-option': 'A middle approach counts the pattern again for each of the two insertion options. It is simpler to reason about, but it repeats a full scan when one scan already holds every number needed.',
  'alt-one-pass-totals': 'A single pass collects the pairs, and two counts give the gains of the two options. This is the same idea as the chosen approach, but every number comes from the same pass over the text.',
  'chosen-strategy': 'Count the existing pairs in one left-to-right pass, count each pattern letter, and keep the larger gain. The work is O(n) time with O(1) extra space, since only a few counters are kept.',
}

// Narration for an implementation beat: the reason first, then what this operation did.
function beatsFor(scene, run) {
  const spec = IMPLEMENTATION[scene.id]
  if (!run) return []
  const steps = run.frames.filter(frame => frame.phase === spec.phase && frame.kind === spec.kind)
  if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
  return [{ title: scene.title, narration: spec.empty }]
}

// One beat per frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) return beatsFor(scene, run)
  const narration = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration }]
}

// The answer for one authored example, for scenes that show it.
export function answerFor(example) {
  return buildTrace(example).result
}
