// Guided-story scenes for Problem 215. Every picture is drawn from the same run the walkthrough uses:
// the heap snapshot, cursor, removed value and comparison all come from the trace frame.
import KthLargestElementScene from './KthLargestElementScene'
import { code } from './algorithm'

const FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-push': frame => frame.phase === 'push',
  'impl-sift-up': frame => frame.phase === 'siftUp',
  'impl-keep': frame => frame.phase === 'keep',
  'impl-pop': frame => frame.phase === 'pop',
  'impl-sift-down': frame => frame.phase === 'siftDown',
  'impl-answer': frame => frame.phase === 'done',
}

// Narration for scenes that are not tied to one trace frame. Each beat is written for this problem.
const OVERVIEW_TEXT = {
  'overview-goal': 'The task is to find the kth largest value in an unsorted list, counting repeated values as separate ranks. Sorting would answer it, but a small heap of at most k values is enough.',
  'overview-why-min-heap': 'A min-heap keeps its smallest value at the root. If the heap holds the k largest numbers seen so far, the root is the smallest of them, and that root is the kth largest overall.',
}

const OVERVIEW_SCENES = Object.keys(OVERVIEW_TEXT)

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (OVERVIEW_TEXT[scene.id]) return [{ title: scene.title, narration: OVERVIEW_TEXT[scene.id] }]
  const filter = FILTERS[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// Shows the pseudocode line the frame is about, with the comparison that decided it.
function LineAndDecision({ frame }) {
  return <section aria-label="Code line and decision" className="kl215-decision">
    <p><strong>Code:</strong> <code>{code[frame.activeLine - 1]}</code></p>
    {frame.compare && <p>
      {frame.compare.left.label} <output>{frame.compare.left.value}</output> {frame.compare.op} {frame.compare.right.label} <output>{frame.compare.right.value}</output>.
      {' '}{frame.compare.verdict}
    </p>}
    {frame.message && <p>{frame.message}</p>}
  </section>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const frame = beat?.frame ?? run.frames[0]
  if (OVERVIEW_SCENES.includes(scene.id)) {
    return <div className="kl215-learning">
      <p>{OVERVIEW_TEXT[scene.id]}</p>
      <KthLargestElementScene run={run} step={frame} />
    </div>
  }
  return <div className="kl215-learning">
    <KthLargestElementScene run={run} step={frame} />
    <LineAndDecision frame={frame} />
  </div>
}
