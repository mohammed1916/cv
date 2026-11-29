// Array with the three cut indices marked and the four parts shaded in turn.
// Remembered left sums (the set for the current middle cut) are listed beside the array.
const PART_COLOURS = ['#bfdbfe', '#fde68a', '#bbf7d0', '#fbcfe8']

export default function SplitArrayEqualSumScene({ run, step }) {
  const nums = step.nums ?? run.input
  const cuts = step.cuts ?? {}
  const { i, j, k } = cuts
  // Part boundaries: [0..i-1], [i+1..j-1], [j+1..k-1], [k+1..n-1]. Cut values are not in any part.
  const partOf = index => {
    if (i == null || j == null) return -1
    if (index < i) return 0
    if (index === i) return -2
    if (index < j) return 1
    if (index === j) return -2
    if (k == null) return -1
    if (index < k) return 2
    if (index === k) return -2
    return 3
  }
  const seen = step.seen ?? []

  return (
    <div className="sa-scene">
      <div className="sa-message">{step.message}</div>

      <section aria-label="Array with cuts">
        <h4>Values and cuts</h4>
        <div className="sa-row">
          {nums.map((value, index) => {
            const part = partOf(index)
            const cut = part === -2
            const label = index === i ? 'i' : index === j ? 'j' : index === k ? 'k' : null
            return (
              <div key={index} className={`sa-cell${cut ? ' sa-cell--cut' : ''}`}
                style={part >= 0 ? { background: PART_COLOURS[part] } : undefined}>
                <span className="sa-label">{label ?? ''}</span>
                <strong>{value}</strong>
                <span className="sa-index">{index}</span>
              </div>
            )
          })}
        </div>
        {step.parts && (
          <p className="sa-note">
            Sums checked: {step.parts.map((part, index) => <span key={index}>{index === 0 ? 'left ' : index === 1 ? 'last ' : ''}{part}{index < step.parts.length - 1 ? ', ' : ''}</span>)}
          </p>
        )}
      </section>

      <section aria-label="Remembered left sums">
        <h4>Remembered left sums for this middle cut</h4>
        <div className="sa-seen">
          {seen.length === 0 ? <span className="sa-empty">none yet</span>
            : seen.map((value, index) => <span key={`${index}-${value}`} className="sa-chip">{value}</span>)}
        </div>
      </section>

      {step.found && <div className="sa-found">Four equal parts found.</div>}
      {step.phase === 'done' && <div className="sa-note">Result: {String(run.result)}</div>}

      <style>{`
        .sa-scene{display:flex;flex-direction:column;gap:12px}
        .sa-scene h4{margin:0 0 6px;font-size:12px}
        .sa-message{font-size:12px;font-weight:600}
        .sa-row{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end}
        .sa-cell{position:relative;min-width:34px;padding:14px 6px 14px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface2);color:#111827}
        .sa-cell strong{font-size:13px}
        .sa-cell--cut{background:#fee2e2;border:2px solid #dc2626;color:#0f172a;}
        .sa-label{position:absolute;top:1px;left:0;right:0;font-size:10px;font-weight:700;color:#7f1d1d}
        .sa-index{position:absolute;bottom:1px;left:0;right:0;font-size:10px;color:#374151}
        .sa-note,.sa-empty{font-size:12px;color:var(--text-muted);margin:6px 0 0}
        .sa-seen{display:flex;flex-wrap:wrap;gap:6px}
        .sa-chip{padding:3px 8px;border:1px solid #0ea5e9;border-radius:999px;font-size:12px;font-variant-numeric:tabular-nums}
        .sa-found{padding:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-weight:700;font-size:13px}
      `}</style>
    </div>
  )
}
