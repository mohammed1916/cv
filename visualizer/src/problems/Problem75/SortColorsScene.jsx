// Unique scene for Problem 75: the four Dutch-flag regions drawn over the array.
// Region names are printed as text as well as colour. Reads only the frame it is given.
const REGION_OF = (index, step) => {
  if (index < step.lo) return 'red'
  if (index < step.mid) return 'white'
  if (index <= step.hi) return 'unknown'
  return 'blue'
}

const REGION_LABEL = { red: 'R', white: 'W', unknown: '?', blue: 'B' }

export default function SortColorsScene({ step }) {
  const { nums, lo, mid, hi } = step
  const counts = {
    red: Math.max(0, Math.min(lo, nums.length)),
    white: Math.max(0, mid - lo),
    unknown: Math.max(0, Math.min(hi, nums.length - 1) - mid + 1),
    blue: Math.max(0, nums.length - hi - 1),
  }
  const pointers = [['lo', lo], ['mid', mid], ['hi', hi]].filter(([, index]) => index >= 0 && index < nums.length)

  return <div className="sc75-scene">
    <div className="sc75-regions" role="list" aria-label="Region sizes">
      <span role="listitem" className="sc75-tag sc75-tag--red">Red 0s [0..lo-1]: {counts.red}</span>
      <span role="listitem" className="sc75-tag sc75-tag--white">White 1s [lo..mid-1]: {counts.white}</span>
      <span role="listitem" className="sc75-tag sc75-tag--unknown">Unknown [mid..hi]: {counts.unknown}</span>
      <span role="listitem" className="sc75-tag sc75-tag--blue">Blue 2s [hi+1..n-1]: {counts.blue}</span>
    </div>

    <div className="sc75-array" aria-label="Array being partitioned">
      {nums.map((value, index) => {
        const region = REGION_OF(index, step)
        const classes = ['sc75-cell', `sc75-cell--${region}`]
        if (index === step.inspectIndex) classes.push('sc75-cell--inspect')
        if (index === step.swapA || index === step.swapB) classes.push('sc75-cell--swap')
        const marks = pointers.filter(([, p]) => p === index).map(([name]) => name).join(' ')
        return <div key={index} className="sc75-column">
          <span className="sc75-pointer">{marks}</span>
          <div className={classes.join(' ')} title={`nums[${index}] = ${value}`}>
            <strong>{value}</strong>
            <small>{REGION_LABEL[region]}</small>
          </div>
          <span className="sc75-index">{index}</span>
        </div>
      })}
    </div>

    <p className="sc75-note">
      {step.inspectIndex != null ? `Inspecting index ${step.inspectIndex}. ` : ''}
      Labels: R red, W white, ? unknown, B blue.
    </p>

    <style>{`
      .sc75-scene{display:flex;flex-direction:column;gap:12px}
      .sc75-regions{display:flex;flex-wrap:wrap;gap:6px}
      .sc75-tag{padding:4px 8px;border-radius:6px;font-size:12px;border:1px solid var(--border)}
      .sc75-tag--red{background:#fee2e2;color:#0f172a;}
      .sc75-tag--white{background:#f3f4f6;color:#0f172a;}
      .sc75-tag--unknown{background:#fef9c3;color:#0f172a;}
      .sc75-tag--blue{background:#dbeafe;color:#0f172a;}
      .sc75-array{display:flex;gap:6px;overflow-x:auto;padding:6px 2px}
      .sc75-column{display:flex;flex-direction:column;align-items:center;min-width:34px}
      .sc75-pointer{min-height:16px;font-size:11px;font-weight:700;color:#1d4ed8}
      .sc75-cell{width:34px;height:44px;border-radius:6px;border:2px solid transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#111827}
      .sc75-cell strong{font-size:15px}
      .sc75-cell small{font-size:10px}
      .sc75-cell--red{background:#fecaca;color:#0f172a;}
      .sc75-cell--white{background:#e5e7eb;color:#0f172a;}
      .sc75-cell--unknown{background:#fef08a;border-style:dashed;border-color:#a16207;color:#0f172a;}
      .sc75-cell--blue{background:#bfdbfe;color:#0f172a;}
      .sc75-cell--inspect{outline:3px solid #7c3aed}
      .sc75-cell--swap{border-color:#dc2626}
      .sc75-index{font-size:11px;color:var(--text-muted)}
      .sc75-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
