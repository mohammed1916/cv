// Pure narration for the guided story. Beats are built from the same trace the walkthrough uses.
import { examples } from './algorithm.js'

const EDGE_LABELS = {
  'edge-first-press': 'First press is longest',
  'edge-tie': 'Tie goes to larger key',
  'edge-single-key': 'Single key',
}

// Edge inputs are the subset of the six problem examples that exercise an edge case.
export const edgeExamples = Object.fromEntries(
  Object.entries(EDGE_LABELS).map(([sceneId, label]) => [sceneId, examples.find(e => e.label === label)?.input]),
)

const PHASE_SENTENCE = {
  start: 'Start with the first press as the best so far. Its duration is its release time, because the clock starts at 0.',
  compare: 'For each later press, subtract the previous release to get its duration. Compare that duration with the best so far, breaking ties on the key.',
  update: 'A press that wins replaces the stored key and duration. The stored duration is what every later press is compared against.',
  done: 'When the scan ends, the stored key is the answer. Every press has been compared exactly once.',
}

const IMPL_PHASE = { 'impl-start': 'start', 'impl-compare': 'compare', 'impl-update': 'update', 'impl-done': 'done' }

const TEXT = {
  'problem-input': 'The input gives a list of release times and the key pressed at each release. Press i starts when press i minus one is released, and the first press starts at time 0. The output is one lowercase letter, the key that was held longest.',
  'req-duration': 'Each press lasts from the previous release to its own release. The first press has no previous release, so it starts from time 0. In the walkthrough these durations are the numbers each step compares.',
  'req-individual': 'The question compares single presses, not totals. A key pressed twice is judged by its longest single press, not by the sum of its presses. Adding durations per key answers a different question.',
  'req-start-zero': 'The clock starts at time 0 before any key is pressed. So the first duration is the first release time minus 0. This is why the first press can be the slowest one.',
  'req-strict-times': 'Release times strictly increase, so every later duration is at least 1. Equal times would give a zero-length press, which the problem does not allow. The parser rejects any list that does not increase.',
  'req-one-key-per-release': 'Each release time pairs with exactly one key. The two lists have the same length. Position i in one list describes the same press as position i in the other.',
  'req-lowercase': 'Keys are lowercase letters only. Comparing two keys is therefore a plain character comparison. A larger letter is one later in the alphabet.',
  'edge-first-press': 'The first press can be the longest one, because its duration is its release time with no earlier press to subtract. A later press has to beat it strictly, or tie with a larger key. The example below starts with the longest press.',
  'edge-tie': 'Two presses can last the same time. The rule then picks the larger key letter, so the later press wins only if its key is larger. The example below has two equal durations and the larger key wins.',
  'edge-single-key': 'With one press there is nothing to compare. The only key is the answer, and its duration is its release time. The example below has one press.',
  'intuition-running-best': 'You do not need every duration at once. Keep the best press seen so far and compare each new press with it. One pass over the presses is enough.',
  'intuition-one-pass': 'Each new press either beats the stored best or it does not. Only a winner changes the stored answer. So the scan needs just two values: the best key and its duration.',
  'intuition-tie-rule': 'Ties need one more rule. When two presses last the same, the larger letter wins. So the comparison is longer duration first, then larger key. This check happens on every press, not only at the start.',
  'alt-accumulate': 'A tempting shortcut is to add each key\'s durations and take the largest total. That answers a different question, because a key pressed many times would win. The problem asks for one longest single press.',
  'alt-store-durations': 'Another approach stores every duration in an array, then scans that array for the maximum. It is correct and runs in O(n) time. It uses O(n) extra space, while the running-best scan keeps only two values.',
  'alt-sort': 'Sorting the presses by duration and then by key would also find the answer. It costs O(n log n) time, which is more work than a single pass needs. The running-best scan finishes in one pass.',
  'select-running-best': 'Choose the running-best scan. It runs in O(n) time and uses O(1) extra space, and it applies the tie rule inline. The visual shows this scan on the current input.',
}

// Beats for the implementation scenes: each trace frame of the matching phase is one beat.
function implementationBeats(sceneId, run) {
  const phase = IMPL_PHASE[sceneId]
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{
      title: 'No comparison',
      narration: 'This input has only one press, so no later press needs a comparison. The stored key stays as the first press.',
      step: null,
    }]
  }
  return frames.map(frame => ({
    title: phase,
    narration: `${PHASE_SENTENCE[phase]} ${frame.message}`,
    step: frame,
  }))
}

// Narration for one scene. Every beat is two to four sentences drawn from the problem's own mechanics.
export function getLearningSteps({ scene, run }) {
  if (IMPL_PHASE[scene.id]) {
    return run ? implementationBeats(scene.id, run) : []
  }
  if (scene.id === 'problem-answer') {
    const answer = run ? `For the current input the answer is ${run.result}.` : 'The answer is the key with the longest single press.'
    return [{ title: scene.title, narration: `The answer is the key whose single press lasted longest. Ties go to the larger key letter. ${answer}` }]
  }
  if (scene.id === 'req-duration' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input the durations are ${run.durations.join(', ')}.` }]
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
