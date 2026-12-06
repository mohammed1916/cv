// Scenes for the guided story. Every beat is taken from the real trace frames passed in as `run`.

// Scene ids map to the trace phases they show. Any other id shows the whole trace in order.
const PHASE_OF_SCENE = {
  'scene-counts': 'start',
  'scene-extend': 'extend',
  'scene-new-run': 'start-new',
  'scene-reject': 'reject',
  'scene-finish': 'done',
}

const NOTE = {
  start: 'Counting first means each copy is spent exactly once, in the order the values appear.',
  extend: 'Joining an existing run keeps its length growing and leaves the spare copies untouched.',
  'start-new': 'A new run of three costs one copy each of the next two values, so they are no longer free.',
  reject: 'No run can take this value, so the greedy pass cannot finish and the answer is false.',
  done: 'Every value was placed in a run of length at least three, so a valid split exists.',
}

// Returns the beats for one scene. Each beat keeps the trace frame it describes.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames)) return []
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This input never reaches this step, because the greedy pass stopped earlier or the counting step already covers it.' }]
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${NOTE[frame.phase] ?? ''}`.trim(),
    frame,
  }))
}

function RunTails({ tails }) {
  const open = Object.entries(tails ?? {}).filter(([, count]) => count > 0)
  return <output aria-label="Open runs">
    {open.length === 0
      ? 'No run is open yet.'
      : <>Open runs, listed by last value: {open.map(([end, count]) => <span key={end} style={{ marginRight: 10, fontFamily: 'monospace' }}>…{end} ×{count}</span>)}</>}
  </output>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!scene) return <p>Choose a scene to see it.</p>
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  return <>
    <p>{frame.why}</p>
    {frame.value !== null && frame.value !== undefined && <p>Current value: <strong>{frame.value}</strong></p>}
    <RunTails tails={frame.tails} />
    {frame.compare && <p role="status">
      {frame.compare.left.label} = {frame.compare.left.value}, needed {frame.compare.op} {frame.compare.right.value}: {frame.compare.verdict}.
    </p>}
    {frame.result !== undefined && <p role="status">Result: {String(frame.result)}</p>}
  </>
}
