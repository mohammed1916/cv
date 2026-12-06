// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { traceFor } from './algorithm.js'
import BullsAndCowsScene from './BullsAndCowsScene'

// Scene list for this problem. The story wiring reads it; storyGuide.json is left unchanged.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'The expected answer' },
  { id: 'req-bull-cow', title: 'Bull or cow' },
  { id: 'req-spare-limit', title: 'Each secret digit pays once' },
  { id: 'impl-start', title: 'Start the counts' },
  { id: 'impl-bull-check', title: 'Pass 1: compare a position' },
  { id: 'impl-bull', title: 'Pass 1: record a bull' },
  { id: 'impl-tally', title: 'Pass 1: tally a secret digit' },
  { id: 'impl-cow-skip', title: 'Pass 2: skip a bull' },
  { id: 'impl-cow-check', title: 'Pass 2: check a spare' },
  { id: 'impl-cow-found', title: 'Pass 2: record a cow' },
  { id: 'impl-done', title: 'Return the hint' },
  { id: 'intuition-two-passes', title: 'Why two passes' },
  { id: 'chosen-strategy', title: 'The chosen strategy' },
  { id: 'edge-all-bulls', title: 'Every position is a bull' },
  { id: 'edge-no-shared-digit', title: 'No shared digit' },
  { id: 'edge-limited-spares', title: 'Spares run out' },
]

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-all-bulls', label: 'Guess matches the secret', input: '5555,5555' },
  { sceneId: 'edge-no-shared-digit', label: 'No digit in common', input: '1111,2222' },
  { sceneId: 'edge-limited-spares', label: 'Spares run out', input: '1000,0111' },
]

const TEXT = {
  'input-output': 'The input is a secret and a guess with the same number of digits. The output is a hint string xAyB, where x is the number of bulls and y is the number of cows. Both numbers are counted over the whole string.',
  'expected-answer': 'A bull is a digit that is right and in the right place. A cow is a digit that appears in the secret but is in a different place. The hint lists the bulls first, then the cows.',
  'req-bull-cow': 'A position is a bull only when the secret and guess have the same digit there. A digit that matches somewhere else in the secret is a cow instead. A bull is never counted as a cow.',
  'req-spare-limit': 'Each unmatched secret digit can pay for at most one cow. If the secret has one 3 that is not a bull, only one guess 3 can become a cow. Tallies keep this count.',
  'impl-start': 'Start with bulls and cows at 0 and ten empty tallies, one per digit. Nothing has been compared yet, so the counts are empty.',
  'impl-bull-check': 'Compare the secret and guess digit at the same position. The loop does this for every position in pass 1.',
  'impl-bull': 'The digits match in the same place, so this position is a bull. A bull is counted once and is not added to a tally.',
  'impl-tally': 'The digits differ here, so the secret digit goes into its tally. The tally records a spare secret digit that pass 2 can use for a cow.',
  'impl-cow-skip': 'Pass 2 starts over the positions. This position is already a bull, so it is skipped and cannot be a cow as well.',
  'impl-cow-check': 'For a guess digit that is not a bull, look at its tally. A count above 0 means a spare secret digit is available.',
  'impl-cow-found': 'A spare exists, so this guess digit is a cow. One spare is taken from the tally so the next position cannot use it again.',
  'impl-done': 'Both passes are complete, so the counts are final. The result is bulls, the letter A, cows, and the letter B.',
  'intuition-two-passes': 'Bulls must be known before cows can be counted, because a bull takes its digit out of the cow count. The first pass finds bulls and leaves the unmatched secret digits in tallies. The second pass spends those tallies on guess digits.',
  'chosen-strategy': 'Two passes with ten digit tallies give the answer in O(n) time. The extra space is fixed at ten counters, so it is O(1).',
  'edge-all-bulls': 'When the guess equals the secret, every position is a bull. Pass 2 skips every position, so no cows are counted. The answer has no cows.',
  'edge-no-shared-digit': 'When no digit appears in both numbers, every position is a miss. Both counts stay at 0 and the hint is 0A0B.',
  'edge-limited-spares': 'The secret has one 1 and three 0s, and none of them match the guess in place. The first guess 0 and the first guess 1 each use one spare, but the later guess 1s find no spare left. The answer is 0A2B, so the tallies stop extra cows.',
}

// Narration for the implementation scenes: the authored line plus the frame's own message.
const IMPLEMENTATION_PHASE = {
  'impl-start': frame => frame.phase === 'init',
  'impl-bull-check': frame => frame.phase === 'bull_check' && frame.activeLine === 5,
  'impl-bull': frame => frame.phase === 'bull_found',
  'impl-tally': frame => frame.phase === 'tally',
  'impl-cow-skip': frame => frame.phase === 'cow_check' && frame.activeLine === 8,
  'impl-cow-check': frame => frame.phase === 'cow_check' && frame.activeLine === 9,
  'impl-cow-found': frame => frame.phase === 'cow_found',
  'impl-done': frame => frame.phase === 'done',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const filter = IMPLEMENTATION_PHASE[id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${TEXT[id]} ${frame.message}`, frame }))
  }
  const text = TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: secret and guess <code>{example.input}</code></p>
    <BullsAndCowsScene step={last} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASE[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_PHASE[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <BullsAndCowsScene step={frame} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{TEXT[id]}</p>
    <p>Result for the current input: <output>{run.result}</output></p>
  </>

  return <p>{TEXT[id] ?? scene.title}</p>
}
