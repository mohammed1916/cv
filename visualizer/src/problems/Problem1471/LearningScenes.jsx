import { buildTrace } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const chip = { minWidth: 40, padding: '3px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }
const row = { display: 'flex', gap: 4, flexWrap: 'wrap' }

function Values({ label, values, highlight = () => false }) {
  return <div style={{ display: 'grid', gap: 4 }}>
    <small style={{ color: 'var(--text-dim)' }}>{label}</small>
    <div role="list" aria-label={label} style={row}>
      {values.map((value, i) => <span key={i} role="listitem" style={{ ...chip, borderColor: highlight(i) ? 'var(--primary)' : 'var(--border)', borderWidth: highlight(i) ? 2 : 1 }}>{value}</span>)}
    </div>
  </div>
}

// A small example scene: the fixed input, its median and the answer it gives.
function EdgeView({ edge }) {
  const run = buildTrace(edge.input)
  const median = run.frames.find(f => f.phase === 'median')?.snapshot.median
  return <div style={{ display: 'grid', gap: 10 }}>
    <Values label="Example input" values={edge.input.arr} />
    <p style={{ color: 'var(--text)' }}>k = {edge.input.k}. Lower median = <strong>{median}</strong>.</p>
    <Values label="Answer" values={run.result} />
  </div>
}

// The trace state for the frame this beat describes, drawn from the user's own run.
function FrameView({ run, step }) {
  const { sorted = [], median, medianIndex, ranked = [], chosen = [] } = step.snapshot
  return <div style={{ display: 'grid', gap: 10 }}>
    {sorted.length > 0 && <Values label="Sorted copy" values={sorted} highlight={i => i === medianIndex} />}
    {median !== null && median !== undefined && <p style={{ color: 'var(--text)' }}>Median = <strong>{median}</strong></p>}
    {ranked.length > 0 && <div style={{ display: 'grid', gap: 4 }}>
      <small style={{ color: 'var(--text-dim)' }}>Ranked by strength</small>
      <div role="list" aria-label="Ranked values" style={row}>
        {ranked.map((item, i) => <span key={i} role="listitem" style={{ ...chip, opacity: chosen.length && !chosen.includes(item.value) ? 0.4 : 1 }}>
          {item.value} <small>d={item.distance}</small>
        </span>)}
      </div>
    </div>}
    {chosen.length > 0 && <Values label={`Chosen (k = ${run.input.k})`} values={chosen} />}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES.find(c => c.id === scene.id)
  if (edge) return <EdgeView edge={edge} />
  if (beat?.step) return <FrameView run={run} step={beat.step} />
  return <p style={{ color: 'var(--text)' }}>{beat?.narration}</p>
}
