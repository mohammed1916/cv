// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const KEPT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const CHANGED = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'

// Sorted values as cells. With a window, the kept run is green, the values that the three changes
// overwrite are red and dashed, and the l and r pointers mark the first and last kept cell.
function ValueStrip({ sorted, left = null, right = null }) {
  const hasWindow = left !== null && right !== null
  const removedLow = hasWindow ? left : 0
  const removedHigh = hasWindow ? sorted.length - 1 - right : 0
  return <>
    <div role="img" aria-label="Sorted values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {sorted.map((value, i) => {
        const kept = hasWindow && i >= left && i <= right
        const changed = hasWindow && !kept
        return <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: changed ? '1px dashed var(--danger, #c0392b)' : '1px solid var(--border)', background: kept ? KEPT : changed ? CHANGED : 'var(--surface)', opacity: changed ? 0.6 : 1 }}>
          <div>{value}</div>
          <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{hasWindow && i === left ? 'l' : ''}{hasWindow && i === right ? 'r' : ''}{changed ? 'x' : ''}</small>
        </div>
      })}
    </div>
    {hasWindow && <p>Changed from the low end: <strong>{removedLow}</strong>. Changed from the high end: <strong>{removedHigh}</strong>. Kept window: sorted[{left}] to sorted[{right}].</p>}
  </>
}

// The narrowest window the trace kept, if it kept one.
function bestWindow(run) {
  const frame = [...run.frames].reverse().find(f => f.phase === 'best')
  return frame ? { left: frame.snapshot.left, right: frame.snapshot.right } : null
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const edge = EDGE_CASES[scene.id]
  const run = beat?.run ?? sceneRun
  if (edge && run) {
    const sorted = [...run.input].sort((a, b) => a - b)
    const window = bestWindow(run)
    return <>
      <p>Input: <code>[{run.input.join(', ')}]</code></p>
      {run.input.length <= 4
        ? <p role="status">Four or fewer values: the answer is {run.result} without any window.</p>
        : <>
          <ValueStrip sorted={sorted} left={window?.left} right={window?.right} />
          <p role="status">Narrowest window: width {run.result}.</p>
        </>}
    </>
  }
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (beat?.step?.snapshot?.sorted) {
    const { sorted, left, right, best, width } = beat.step.snapshot
    return <>
      <ValueStrip sorted={sorted} left={left} right={right} />
      {width !== undefined && width !== null && <p>This window's width: <strong>{width}</strong></p>}
      <p>Narrowest width so far: <strong>{best === null || best === undefined || best === Infinity ? 'none yet' : best}</strong></p>
    </>
  }
  return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
}
