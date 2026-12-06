// Guided-story scenes for Problem 514. Every picture is drawn from the frames of the same run
// that the walkthrough uses, so each scene matches the pseudocode line it is attached to.
import FreedomTrailScene from './FreedomTrailScene'

// Scene id -> the trace phase whose frames it shows.
const PHASE_FOR_SCENE = {
  'ft-start': 'start',
  'ft-letter': 'letter',
  'ft-candidate': 'candidate',
  'ft-commit': 'commit',
  'ft-done': 'done',
}

const framesFor = (run, scene) => {
  const phase = PHASE_FOR_SCENE[scene.id]
  return phase ? run.frames.filter(frame => frame.phase === phase) : []
}

// The two costs compared for a candidate position: the cheapest source against the best other source.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison of sources">
    {compare.left.label} costs <output>{compare.left.value}</output>; {compare.right.label.toLowerCase()} costs <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const frames = framesFor(run, scene)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <FreedomTrailScene run={run} step={frame} />
    <Comparison compare={frame.compare} />
  </li>)}</ol>
}

// One narrated step per matching frame. The narration is the frame's own explanation, so the
// text cannot drift from the state the picture shows.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return framesFor(run, scene).map(frame => ({
    title: scene.title,
    narration: `${frame.why} ${frame.message}`,
    frame,
  }))
}

export const learningSceneIds = Object.keys(PHASE_FOR_SCENE)
