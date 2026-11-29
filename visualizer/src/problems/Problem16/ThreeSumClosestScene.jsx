import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 16: the sorted values with i, l and r pointers, the current sum
// against the target, and the closest sum with its distance. It reads only the frame it is given.
export default function ThreeSumClosestScene({ run, step }) {
  const hasSum = step.sum !== null && step.sum !== undefined
  const side = !hasSum ? '' : step.sum === step.target ? '= target' : step.sum < step.target ? '< target' : '> target'
  const pointers = [
    ...(step.i !== null ? [{ id: 'i', label: 'i', index: step.i, tone: 'primary' }] : []),
    ...(step.l !== null ? [{ id: 'l', label: 'l', index: step.l, tone: 'info' }] : []),
    ...(step.r !== null ? [{ id: 'r', label: 'r', index: step.r, tone: 'warning' }] : []),
  ]
  const highlight = step.phase === 'calc' || step.phase === 'update' ? [step.i, step.l, step.r].filter(index => index !== null) : []

  return <div className="tsc-scene">
    <PointerRail lift={{ scale: 1.15, y: -12 }}
      title="Sorted values · pointers"
      values={step.sorted}
      highlight={highlight}
      pointers={pointers} />

    {hasSum && <div className="tsc-sum">
      <span className="tsc-label">Current sum</span>
      <b className="tsc-value">{step.sum}</b>
      <span className={`tsc-side${step.sum === step.target ? ' exact' : ''}`}>{side}</span>
      <span className={`tsc-distance${step.phase === 'update' ? ' updated' : ''}`}>distance {Math.abs(step.sum - step.target)}</span>
    </div>}

    <div className="tsc-cards">
      <div className="tsc-card"><span>Target</span><b>{step.target}</b></div>
      <div className="tsc-card"><span>Closest sum</span><b>{step.closest}</b></div>
      <div className="tsc-card"><span>Distance</span><b>{step.diff}</b></div>
    </div>

    <style>{`
      .tsc-scene{display:flex;flex-direction:column;gap:12px}
      .tsc-sum{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .tsc-label{color:var(--text-muted)}
      .tsc-value{font-family:monospace;font-size:15px}
      .tsc-side{padding:3px 8px;border-radius:4px;background:#f3f4f6;color:#111827;font-weight:600}
      .tsc-side.exact{background:#dcfce7;color:#14532d}
      .tsc-distance{padding:3px 8px;border-radius:4px;background:#f3f4f6;font-family:monospace;color:#0f172a;}
      .tsc-distance.updated{background:#fef3c7;color:#78350f;font-weight:700}
      .tsc-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .tsc-card{display:flex;flex-direction:column;align-items:center;padding:8px;border:1px solid var(--border);border-radius:6px}
      .tsc-card span{font-size:11px;color:var(--text-muted)}
      .tsc-card b{font-family:monospace;font-size:16px}
    `}</style>
  </div>
}
