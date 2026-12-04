// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const KEPT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'

// Sorted values with the kept window marked. Without a window, every value is shown plainly.
function ValueStrip({ sorted, left = null, right = null }) {
  const hasWindow = left !== null && right !== null
  return <div role="img" aria-label="Sorted values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {sorted.map((value, i) => {
      const kept = hasWindow && i >= left && i <= right
      return <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: kept ? KEPT : 'var(--surface)', opacity: hasWindow && !kept ? 0.5 : 1 }}>
        <div>{value}</div>
        <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{hasWindow && i === left ? 'l' : ''}{hasWindow && i === right ? 'r' : ''}</small>
      </div>
    })}
  </div>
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
    const { sorted, left, right, best } = beat.step.snapshot
    return <>
      <ValueStrip sorted={sorted} left={left} right={right} />
      <p>Narrowest width so far: <strong>{best === null || best === undefined || best === Infinity ? 'none yet' : best}</strong></p>
    </>
  }
  return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
}
