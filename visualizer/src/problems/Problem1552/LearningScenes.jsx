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

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const frame = beat?.step
  const placed = frame?.snapshot?.placed ?? []
  const mid = frame?.snapshot?.mid ?? null
  return <>
    <BasketLine positions={run.input.positions} placed={placed} />
    {frame && <p role="status">{mid !== null && mid !== undefined
      ? `Candidate gap: ${mid}.`
      : `Range ${frame.snapshot.lo} to ${frame.snapshot.hi}.`}</p>}
  </>
}
