// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
// Each scene shows the table F[0..n] exactly as the frame stores it, so the picture matches the code line.

// Scene id -> the trace phase whose frames it shows. Order matches the code: base case, table, loop, fill, return.
const PHASE_FOR_SCENE = {
  'base-case': 'base',
  'table-start': 'init',
  'loop-check': 'loop',
  'fill-entry': 'compute',
  'return-answer': 'done',
}

const CELL_STATE = {
  filled: { background: '#f3e8ff', borderColor: '#c084fc', color: '#0f172a' },
  current: { background: '#ddd6fe', borderColor: '#8b5cf6', color: '#0f172a', transform: 'scale(1.08)' },
  source: { background: '#e0f2fe', borderColor: '#38bdf8', color: '#0f172a' },
  pending: { background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text)', opacity: 0.6, borderStyle: 'dashed' },
  result: { background: '#dcfce7', borderColor: '#22c55e', color: '#0f172a' },
}

// Reads the same frame fields that algorithm.js writes. Returns one narrated step per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`, frame }))
}

// Draws the table F[0..n] for one frame. Cells the frame has not filled yet stay pending.
// When the frame is a fill step, the two source cells i-1 and i-2 are shown as sources and i as current.
function TableSnapshot({ frame }) {
  const n = frame.n
  const cells = Array.from({ length: n + 1 }, (_, index) => index)
  const filledCount = frame.dp.length
  const fill = frame.phase === 'compute'
  const isResult = frame.phase === 'done'
  return <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }} aria-label={`Table F[0..${n}]`}>
    {cells.map(index => {
      let state = index < filledCount ? 'filled' : 'pending'
      if (fill && index === frame.i) state = 'current'
      else if (fill && (index === frame.i - 1 || index === frame.i - 2)) state = 'source'
      if (isResult && index === n) state = 'result'
      const value = index < filledCount ? frame.dp[index] : '?'
      return <div key={index} style={{
        minWidth: 58, padding: 6, border: '2px solid var(--border)', borderRadius: 6, textAlign: 'center',
        fontSize: 12, ...CELL_STATE[state],
      }}>
        <small style={{ display: 'block' }}>F({index})</small>
        <strong style={{ display: 'block', fontFamily: 'monospace', fontSize: 16 }}>{value}</strong>
        <em style={{ display: 'block', fontStyle: 'normal' }}>{state === 'source' ? 'used' : state}</em>
      </div>
    })}
  </div>
}

// Shows the comparison the loop makes, using the numbers stored in the frame.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p style={{ fontFamily: 'monospace', fontSize: 12, margin: '4px 0' }}>
    {left.label} = {left.value} {op} {right.label} = {right.value}. {verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  const frames = run && phase ? run.frames.filter(frame => frame.phase === phase) : []
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <ol style={{ paddingLeft: 18 }}>
    {frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <TableSnapshot frame={frame} />
      <Compare frame={frame} />
      {frame.phase === 'compute' && <p style={{ fontFamily: 'monospace', fontSize: 12 }}>
        F({frame.i}) = F({frame.i - 1}) + F({frame.i - 2})
      </p>}
    </li>)}
  </ol>
}
