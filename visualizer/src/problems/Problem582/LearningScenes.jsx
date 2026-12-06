// Scenes for the guided story. Every picture is drawn from the trace frames in algorithm.js, so the
// drawing and the narration always describe the same frame. Scene ids are the trace phase ids.

const CHIP = {
  display: 'inline-block', minWidth: 36, padding: '4px 8px', margin: 2, borderRadius: 6, textAlign: 'center',
  fontFamily: 'monospace', color: 'var(--text)', border: '1px solid var(--border)', background: 'var(--surface)',
}
const CURRENT = { borderColor: 'var(--primary)', fontWeight: 700, background: 'color-mix(in srgb, var(--primary) 18%, var(--surface))' }
const KILLED = { background: 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))' }
const NEXT = { borderStyle: 'dashed', borderColor: 'var(--primary)' }

const SCENE_PHASE = {
  init: 'init',
  read: 'read',
  traverse: 'traverse',
  kill: 'kill',
  cascade: 'cascade',
  return: 'return',
  done: 'done',
}

// One beat per trace frame in the scene's phase. The narration explains the frame in plain words.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames) return []
  const phase = SCENE_PHASE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// Shows the children map, the call stack and the killed list for one frame.
function ProcessPicture({ frame }) {
  const current = frame.currentProcess
  const next = frame.nextChild
  const returning = frame.returningFrom
  return <>
    <p>Children map:</p>
    <div role="img" aria-label="Children map" style={{ marginBottom: 8 }}>
      {frame.childrenSnapshot.length === 0
        ? <span>empty</span>
        : frame.childrenSnapshot.map(({ parent, children }) => (
          <div key={parent}>
            <span style={CHIP}>{parent}</span> → {children.map(child => (
              <span key={child} style={{ ...CHIP, ...(child === current ? CURRENT : null), ...(child === next ? NEXT : null) }}>{child}</span>
            ))}
          </div>
        ))}
    </div>
    <p>Call stack (bottom to top):</p>
    <div role="img" aria-label="Call stack" style={{ marginBottom: 8 }}>
      {frame.callStack.length === 0
        ? <span>empty</span>
        : frame.callStack.map((callFrame, i) => (
          <span key={`${callFrame.processId}-${i}`} style={{ ...CHIP, ...(i === frame.callStack.length - 1 ? CURRENT : null) }}>dfs({callFrame.processId})</span>
        ))}
    </div>
    <p>Killed so far:</p>
    <div role="img" aria-label="Killed processes">
      {frame.killedOrder.length === 0
        ? <span>none yet</span>
        : frame.killedOrder.map((processId, i) => (
          <span key={`${processId}-${i}`} style={{ ...CHIP, ...KILLED }}>{processId}</span>
        ))}
    </div>
    {returning !== null && returning !== undefined && <p>Returning from process <strong>{returning}</strong>.</p>}
    {next !== null && next !== undefined && <p>Next child to kill: <strong>{next}</strong>.</p>}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? (run?.frames ? [...run.frames].reverse().find(f => f.phase === SCENE_PHASE[scene?.id]) : null)
  if (!run || !frame) return <p>Enter a valid process table to see this scene.</p>
  return <>
    <ProcessPicture frame={frame} />
    <p role="status">{frame.message}</p>
  </>
}
