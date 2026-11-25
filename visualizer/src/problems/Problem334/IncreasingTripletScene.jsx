// Unique scene for Problem 334: the array as boxes, with the current value ringed, the recorded first and second
// candidates labelled by their positions, and a banner once a triple is found. It reads only the frame it is given.
const FIRST = '#38bdf8'
const SECOND = '#a78bfa'
const FOUND = '#22c55e'

const fmt = value => (value === Infinity ? '∞' : String(value))

export default function IncreasingTripletScene({ run, step }) {
  const nums = run.input.nums
  return <div className="triplet-scene">
    <div className="triplet-candidates">
      <span className="triplet-candidate" style={{ borderColor: FIRST, color: FIRST }}>first <strong>{fmt(step.first)}</strong></span>
      <span className="triplet-candidate" style={{ borderColor: SECOND, color: SECOND }}>second <strong>{fmt(step.second)}</strong></span>
    </div>
    <div className="triplet-array" role="list" aria-label="Input values">
      {nums.map((value, index) => {
        const isCurrent = index === step.index
        const isFirst = index === step.firstIndex
        const isSecond = index === step.secondIndex
        const isWinner = isCurrent && step.found === true
        const border = isWinner ? FOUND : isFirst ? FIRST : isSecond ? SECOND : isCurrent ? 'var(--text)' : 'var(--border)'
        return <div key={index} role="listitem" className="triplet-cell">
          <span className="triplet-tag">{isFirst ? 'first' : isSecond ? 'second' : ''}</span>
          <span className="triplet-box" style={{ borderColor: border, boxShadow: isCurrent ? `0 0 0 3px ${border}55` : 'none' }}>{value}</span>
          <span className="triplet-index">{index}</span>
        </div>
      })}
    </div>
    {step.found !== null && <div className={`triplet-banner ${step.found ? 'triplet-banner--yes' : 'triplet-banner--no'}`}>
      {step.found ? 'TRUE: an increasing triplet exists.' : 'FALSE: no increasing triplet exists.'}
    </div>}
    <style>{`
      .triplet-scene{display:flex;flex-direction:column;gap:12px}
      .triplet-candidates{display:flex;gap:10px;flex-wrap:wrap}
      .triplet-candidate{padding:6px 12px;border:1px solid;border-radius:6px;font-size:12px;font-weight:700;display:inline-flex;gap:8px;align-items:baseline}
      .triplet-candidate strong{font-family:monospace;font-size:16px;color:var(--text)}
      .triplet-array{display:flex;gap:10px;flex-wrap:wrap}
      .triplet-cell{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:46px}
      .triplet-tag{height:14px;font-size:10px;font-weight:700;color:var(--text-muted)}
      .triplet-box{width:46px;height:46px;display:flex;align-items:center;justify-content:center;border:2px solid;border-radius:8px;font-family:monospace;font-size:16px;font-weight:700;color:var(--text);background:var(--surface2)}
      .triplet-index{font-size:10px;font-family:monospace;color:var(--text-muted)}
      .triplet-banner{padding:12px 16px;border-radius:8px;font-weight:700;font-size:14px;border:1px solid}
      .triplet-banner--yes{color:#22c55e;border-color:#22c55e;background:rgba(34,197,94,.12)}
      .triplet-banner--no{color:#ef4444;border-color:#ef4444;background:rgba(239,68,68,.12)}
    `}</style>
  </div>
}
