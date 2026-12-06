// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { phases } from './algorithm.js'

const PHASE_IDS = new Set(phases.map(phase => phase.id))

const CELL = {
  base: { minWidth: 34, minHeight: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 600, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  dropped: { opacity: 0.4, background: 'var(--surface-muted, #f3f4f6)' },
  current: { background: '#fbbf24', borderColor: '#b45309', color: '#0f172a', fontWeight: 700 },
  found: { background: '#86efac', borderColor: '#15803d', color: '#0f172a', fontWeight: 700 },
}

// Draws the matrix at one frame. Grey cells are already eliminated: rows above the pointer and columns right of it.
function MatrixAt({ matrix, target, frame, label }) {
  const rows = matrix.length
  const cols = matrix[0].length
  const inRange = frame.row >= 0 && frame.row < rows && frame.col >= 0 && frame.col < cols
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gap: 4, gridTemplateColumns: `repeat(${cols}, minmax(34px, 1fr))` }}>
      {matrix.flatMap((row, r) => row.map((value, c) => {
        const current = inRange && r === frame.row && c === frame.col
        const dropped = r < frame.row || c > frame.col
        const style = { ...CELL.base, ...(dropped ? CELL.dropped : {}), ...(current ? (frame.found ? CELL.found : CELL.current) : {}) }
        return <div key={`${r}-${c}`} style={style} aria-label={`row ${r} column ${c} value ${value}${dropped ? ' eliminated' : ''}`}>{value}</div>
      }))}
    </div>
    <figcaption>
      Target {target}. {inRange ? <>Pointer at row {frame.row}, column {frame.col}.</> : <>The pointer has left the matrix.</>}
    </figcaption>
  </figure>
}

// The comparison the frame made, written out in full.
function Comparison({ frame }) {
  if (!frame.compare) return null
  return <p><output>{frame.compare.left.label} = {frame.compare.left.value}</output> {frame.compare.op} <output>target {frame.compare.right.value}</output>. {frame.compare.verdict}</p>
}

// Frames for a scene: the ones of the same phase, or the whole run when the scene is not a phase.
function framesFor(scene, run) {
  const phase = PHASE_IDS.has(scene.id) ? scene.id : null
  if (phase) return run.frames.filter(frame => frame.phase === phase)
  if (scene.id === 'expected-answer' || scene.id === 'input-output') return run.frames.slice(-1)
  return run.frames.slice(0, 1)
}

export default function LearningScenes({ scene, run }) {
  const frames = framesFor(scene, run)
  const { matrix, target } = run.input
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    {frames.map((frame, index) => <section key={index} aria-label={`${scene.title} frame ${index + 1}`}>
      <p>{frame.message}</p>
      <MatrixAt matrix={matrix} target={target} frame={frame} label={`Matrix at ${frame.phase}`} />
      <Comparison frame={frame} />
      {frame.why && <p>{frame.why}</p>}
    </section>)}
    {scene.id === 'expected-answer' && <p>Result: <output>{String(run.result)}</output></p>}
  </>
}

// Narration for each scene: one step per frame of the matching phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = framesFor(scene, run)
  if (!frames.length) return []
  return frames.map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
}
