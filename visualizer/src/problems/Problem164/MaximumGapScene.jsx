import IndexedSequence from '../../components/shared/IndexedSequence'

// Unique scene for Problem 164: the bucket row. Each bucket shows its min and max, empty
// buckets are marked, and the gap from the previous bucket's maximum is written out.
export default function MaximumGapScene({ run, step }) {
  const buckets = step.buckets
  const active = step.bucket ?? -1
  const role = index => {
    const bucket = buckets[index]
    if (!bucket) return 'empty'
    if (step.phase === 'scan' && index === active) return 'gap'
    return 'value'
  }
  const valueAt = index => {
    const bucket = buckets[index]
    return bucket ? `${bucket[0]}–${bucket[1]}` : '∅'
  }
  return <div className="mg-scene">
    <div className="mg-facts" aria-label="Algorithm state">
      <span>lo {step.lo ?? '–'}</span>
      <span>hi {step.hi ?? '–'}</span>
      <span>width {step.size ?? '–'}</span>
      <span>prev max {step.prevMax ?? '–'}</span>
      <span>best {step.best ?? 0}</span>
    </div>
    <div className="mg-values" aria-label="Input values">
      <strong>Values</strong>
      {step.values.map((value, index) => <span key={index} className={step.x === value ? 'mg-value mg-value--current' : 'mg-value'}>{value}</span>)}
    </div>
    <IndexedSequence label="Buckets (min–max)" length={buckets.length} valueAt={valueAt} active={active} roleAt={role} lift />
    <p className="mg-status" role="status">{step.message}</p>
    <style>{`
      .mg-scene{display:flex;flex-direction:column;gap:10px}
      .mg-facts{display:flex;flex-wrap:wrap;gap:6px;font-size:12px}
      .mg-facts span{padding:3px 8px;border:1px solid var(--border);border-radius:4px}
      .mg-values{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:12px}
      .mg-value{padding:3px 7px;border:1px solid #fca5a5;border-radius:4px;background:#fef2f2;color:#0f172a;}
      .mg-value--current{background:#f87171;color:#fff;font-weight:700}
      .mg-status{margin:0;font-size:13px}
    `}</style>
  </div>
}
