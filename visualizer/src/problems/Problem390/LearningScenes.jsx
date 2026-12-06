// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene maps to one phase of the trace. Each beat is one frame of that phase, so the row,
// removed numbers and head/step shown match the frame the narration describes.
import EliminationRowScene from './EliminationRowScene'

// Scene id -> trace phase. Both spellings of the halving phase are accepted, since the story guide and the trace name it differently.
const SCENE_PHASE = {
  init: 'init',
  start: 'init',
  check: 'check',
  round: 'check',
  eliminate: 'eliminate',
  remove: 'eliminate',
  halve: 'round_end',
  round_end: 'round_end',
  round_complete: 'round_end',
  complete: 'complete',
  done: 'complete',
}

const phaseOf = scene => SCENE_PHASE[scene?.id] ?? SCENE_PHASE[scene?.phase]

// One beat per frame of the scene's phase. Returns [] for scenes this file does not know, so the journey falls back to the scene description.
export function getLearningSteps({ scene, run }) {
  const phase = phaseOf(scene)
  if (!phase || !run) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({
      title: scene.title,
      narration: frame.why,
      step: frame,
    }))
}

export default function LearningScenes({ scene, run, beat }) {
  const phase = phaseOf(scene)
  const step = beat?.step ?? run?.frames.find(frame => frame.phase === phase)
  if (!step) return <p>{scene?.title}</p>
  return <>
    <p>{beat?.narration ?? step.why}</p>
    <EliminationRowScene run={run} step={step} />
  </>
}
