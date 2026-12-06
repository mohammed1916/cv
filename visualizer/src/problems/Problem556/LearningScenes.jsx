// Guided-story scenes for Problem 556. Every beat is a real frame from buildTrace(run.input),
// so the picture and the words always describe the same state of the digits.
import { phases } from './algorithm'

const PHASE_IDS = new Set(phases.map(phase => phase.id))

// One beat per trace frame in the scene's phase. Narration comes from the frame itself.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames || !PHASE_IDS.has(scene.id)) return []
  const label = phases.find(phase => phase.id === scene.id)?.label ?? scene.title
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({
      title: label,
      narration: frame.why || frame.message,
      frame,
    }))
}

const TILE = {
  border: '1px solid var(--border)',
  background: 'var(--surface)',
  color: 'var(--text)',
}

function Tile({ value, index, pivot, successor, tail }) {
  let style = { ...TILE, minWidth: 44, padding: '4px 8px', textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box' }
  let tag = ''
  if (pivot) { style = { ...style, border: '2px solid #a78bfa', background: '#ede9fe', color: '#0f172a' }; tag = 'pivot' }
  else if (successor) { style = { ...style, border: '2px solid #22c55e', background: '#dcfce7', color: '#0f172a' }; tag = 'successor' }
  else if (tail) { style = { ...style, background: '#fef9c3', color: '#0f172a' } }
  return <div style={style}>
    <div style={{ fontSize: 18 }}>{value}</div>
    <small style={{ display: 'block', fontSize: 10, color: pivot || successor || tail ? '#334155' : 'var(--text-muted)' }}>{index}</small>
    <small style={{ display: 'block', minHeight: 12, fontSize: 10, fontWeight: 700 }}>{tag}</small>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  const digits = frame.digits ?? []
  const hasPivot = frame.pivot !== null && frame.pivot !== undefined
  const hasSucc = frame.successor !== null && frame.successor !== undefined
  const showTail = hasPivot && frame.phase === 'reverse'
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <section aria-label="Digits">
      <div role="img" aria-label="Digits of the input" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {digits.map((value, index) => <Tile key={index} value={value} index={index}
          pivot={hasPivot && index === frame.pivot}
          successor={hasSucc && index === frame.successor}
          tail={showTail && index > frame.pivot} />)}
      </div>
    </section>
    {frame.compare && <p role="status" style={{ margin: 0 }}>
      {frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
    {frame.result !== undefined && <section aria-label="Result">
      <strong style={{ fontSize: 20, fontFamily: 'monospace' }}>{frame.result}</strong>
    </section>}
  </div>
}
