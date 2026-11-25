import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 15: the sorted values with i, l and r pointers, the current sum
// and the triples recorded so far. It reads only the frame it is given.
export default function ThreeSumScene({ run, step }) {
  const hasSum = step.sum !== null && step.sum !== undefined
  const verdict = !hasSum ? '' : step.sum === 0 ? '= 0' : step.sum < 0 ? '< 0 → move l' : '> 0 → move r'
  const pointers = [
    ...(step.i !== null ? [{ id: 'i', label: 'i', index: step.i, tone: 'primary' }] : []),
    ...(step.l !== null ? [{ id: 'l', label: 'l', index: step.l, tone: 'info' }] : []),
    ...(step.r !== null ? [{ id: 'r', label: 'r', index: step.r, tone: 'warning' }] : []),
  ]
  const highlight = step.phase === 'found' ? [step.i, step.l, step.r].filter(index => index !== null) : []

  return <div className="ts3-scene">
    <PointerRail lift={{ scale: 1.15, y: -12 }}
      title="Sorted values · pointers"
      values={step.sorted}
      highlight={highlight}
      pointers={pointers} />

    {hasSum && <div className="ts3-sum">
      <span className="ts3-sum-label">nums[i] + nums[l] + nums[r]</span>
      <b className="ts3-sum-value">{step.sum}</b>
      <span className={`ts3-verdict${step.sum === 0 ? ' zero' : step.sum < 0 ? ' neg' : ' pos'}`}>{verdict}</span>
    </div>}

    <section aria-label="Triples found">
      <h4>Triples found ({step.result.length})</h4>
      {step.result.length === 0
        ? <span className="ts3-empty">none yet</span>
        : <div className="ts3-list">
          {step.result.map(triple => <span key={triple.join(',')} className="ts3-triple">[{triple.join(', ')}]</span>)}
        </div>}
    </section>

    <style>{`
      .ts3-scene{display:flex;flex-direction:column;gap:12px}
      .ts3-scene h4{margin:0 0 6px;font-size:12px}
      .ts3-sum{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .ts3-sum-label{font-family:monospace}
      .ts3-sum-value{font-family:monospace;font-size:15px}
      .ts3-verdict{padding:3px 8px;border-radius:4px;font-weight:600;background:#f3f4f6;color:#111827}
      .ts3-verdict.zero{background:#dcfce7;color:#14532d}
      .ts3-verdict.neg{background:#dbeafe;color:#1e3a8a}
      .ts3-verdict.pos{background:#fee2e2;color:#7f1d1d}
      .ts3-list{display:flex;flex-direction:column;gap:6px}
      .ts3-triple{padding:6px 10px;border:1px solid #86efac;border-radius:6px;background:#f0fdf4;color:#15803d;font-family:monospace;font-size:12px}
      .ts3-empty{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
