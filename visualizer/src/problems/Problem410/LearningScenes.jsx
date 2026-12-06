// Guided-story scenes for Problem 410. Each scene shows one kind of decision from the binary-search
// loop, drawn from the trace frames of the same run. The frame's activeLine matches the code line
// the scene is about: 2 range, 4 try bound, 7 extend part, 8 start new part, 9 feasible, 10 not feasible, 11 answer.
import SplitBoundScene from './SplitBoundScene'
import { traceFor } from './learningSteps.js'

// Scene id -> the trace phase it shows.
const SCENE_PHASES = {
  'split-range': 'init',
  'split-try-bound': 'check',
  'split-extend-part': 'place',
  'split-new-part': 'cut',
  'split-feasible': 'feasible',
  'split-not-feasible': 'infeasible',
  'split-answer': 'done',
}

// A small authored input used only when the learner's run never reaches a scene's phase.
const SAMPLE_INPUT = '4, 9, 1, 6, 3\n2'

export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASES[scene.id]
  if (!phase) return []
  const source = run?.frames?.some(frame => frame.phase === phase) ? run : traceFor(SAMPLE_INPUT)
  return source.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame, run: source }))
}

export default function LearningScenes({ scene, beat, run }) {
  const phase = SCENE_PHASES[scene?.id]
  if (!phase) return null
  const current = beat?.run ?? run
  const frame = beat?.frame ?? current?.frames?.find(item => item.phase === phase)
  if (!frame || !current) return null
  const compare = frame.compare
  return <section aria-label={scene.title}>
    <SplitBoundScene run={current} step={frame} />
    {compare && <p className="sb-compare">
      {compare.left.label} <code>{compare.left.value}</code> {compare.op} {compare.right.label} <code>{compare.right.value}</code>. {compare.verdict}
    </p>}
  </section>
}
