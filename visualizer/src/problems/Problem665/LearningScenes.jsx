// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm'

// Scene ids map onto the trace phases. Each scene shows the frames of its phase, in order.
const PHASE_OF_SCENE = {
  'scene-start': 'start',
  'scene-scan': 'scan',
  'scene-repair': 'fix',
  'scene-second-drop': 'fail',
  'scene-answer': 'done',
}

const PHASE_NOTE = {
  start: 'The array is copied, so the input is never edited, and the budget of one change is not spent yet.',
  scan: 'Each adjacent pair is compared once. A pair in order costs nothing and the scan moves right.',
  fix: 'The single allowed change is spent here. Which side is changed depends on the value before the drop.',
  fail: 'The scan stops at this point because the budget is already used and another drop cannot be repaired.',
  done: 'The scan reached the end without a second drop, so the single change was enough.',
}

const PHASE_TITLE = {
  start: 'Start with a budget of one',
  scan: 'Compare the next pair',
  fix: 'Spend the one change',
  fail: 'A second drop',
  done: 'Answer found',
}

// Beats for one scene. Each beat carries a real trace frame, so the picture always matches the code step.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return [{ title: scene.title ?? 'Scene', narration: `${scene.title ?? 'This scene'} is not part of this walkthrough.` }]
  const source = run ?? buildTrace(scene.input ?? [])
  if (!source?.frames) return []
  const frames = source.frames.filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title ?? PHASE_TITLE[phase], narration: `This input never reaches this step. ${PHASE_NOTE[phase]}` }]
  }
  return frames.map(frame => ({
    title: PHASE_TITLE[phase],
    narration: `${frame.message} ${PHASE_NOTE[phase]}`,
    frame,
  }))
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const frame = beat?.frame ?? (sceneRun ? sceneRun.frames[0] : null)
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  return <>
    <IndexedSequence label="Working copy (changes spent so far)" length={frame.a.length} active={frame.index}
      valueAt={i => frame.a[i]}
      roleAt={i => (frame.fixed === i ? 'changed' : i === frame.index - 1 ? 'l' : i === frame.index ? 'r' : '')} />
    <output aria-label="Changes spent">{`Changes spent: ${frame.changes} of 1`}</output>
    {frame.compare && <p>{frame.compare.left.label}: <strong>{frame.compare.left.value}</strong>, {frame.compare.right.label}: <strong>{frame.compare.right.value}</strong>. {frame.compare.verdict}</p>}
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
