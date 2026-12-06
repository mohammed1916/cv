// Scene pictures for the guided story. Each one is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

function BasketLine({ positions, placed = [] }) {
  const sorted = [...positions].sort((a, b) => a - b)
  const low = sorted[0]
  const span = Math.max(1, sorted[sorted.length - 1] - low)
  return <div aria-label="Basket line" style={{ position: 'relative', height: 48, border: '1px solid var(--border)', margin: '8px 0' }}>
    {sorted.map(p => <div key={p} title={`Position ${p}`} data-placed={placed.includes(p)} style={{
      position: 'absolute', left: `${((p - low) / span) * 96}%`, top: 10, width: 14, height: 24, borderRadius: 7,
      background: placed.includes(p) ? '#bbf7d0' : 'var(--surface2)',
    }} />)}
  </div>
}

// Bar showing the candidate-gap search range [lo, hi] over the full possible span, with the probe marked.
function GapRange({ lo, hi, mid, span }) {
  const pct = v => `${Math.min(100, Math.max(0, (v / span) * 100))}%`
  return <div aria-label="Gap search range" style={{ position: 'relative', height: 18, border: '1px solid var(--border)', margin: '6px 0 10px' }}>
    <div data-range style={{ position: 'absolute', left: pct(lo), width: `calc(${pct(hi)} - ${pct(lo)})`, top: 0, bottom: 0, background: 'var(--surface2)' }} />
    {mid !== null && mid !== undefined && <div data-mid title={`Candidate ${mid}`} style={{ position: 'absolute', left: pct(mid), top: -4, bottom: -4, width: 2, background: '#f59e0b' }} />}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const frame = beat?.step
  const snap = frame?.snapshot
  const placed = snap?.placed ?? []
  const mid = snap?.mid ?? null
  const sorted = [...run.input.positions].sort((a, b) => a - b)
  const span = Math.max(1, sorted[sorted.length - 1] - sorted[0])
  const lo = snap?.lo ?? 1
  const hi = snap?.hi ?? span
  return <>
    <BasketLine positions={run.input.positions} placed={placed} />
    <GapRange lo={lo} hi={hi} mid={mid} span={span} />
    {frame && <p role="status">{mid !== null && mid !== undefined
      ? (frame.phase === 'probe'
        ? `Candidate gap ${mid}. Testing whether ${run.input.m} balls fit.`
        : `Candidate gap ${mid}: ${placed.length} ball${placed.length === 1 ? '' : 's'} placed, ${run.input.m} needed.`)
      : `Range ${lo} to ${hi}.`}</p>}
  </>
}
