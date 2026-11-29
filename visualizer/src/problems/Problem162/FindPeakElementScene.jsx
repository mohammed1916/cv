import PointerRail from '../../components/shared/PointerRail'

const BAR_MAX_H = 120

// Unique scene for Problem 162: bar heights show the array shape, and the search window
// narrows around the peak. Every cue is also stated in text, not only by colour.
export default function FindPeakElementScene({ run, step }) {
  const values = step.values
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const pointers = [
    { id: 'lo', label: 'lo', index: step.lo, tone: 'info' },
    ...(step.mid != null ? [{ id: 'mid', label: 'mid', index: step.mid, tone: 'primary' }] : []),
    { id: 'hi', label: 'hi', index: step.hi, tone: 'warning' },
  ]
  const comparison = step.mid != null && step.mid + 1 < values.length
    ? `nums[${step.mid}] = ${values[step.mid]}, nums[${step.mid + 1}] = ${values[step.mid + 1]}`
    : null
  return <div className="fp162-scene">
    <div className="fp162-scroll">
      <PointerRail
        scrollable={false}
        title="Search window"
        values={values}
        range={{ start: step.lo, end: step.hi }}
        pointers={step.result == null ? pointers : []}
        highlight={step.result != null ? [step.result] : []}
      />
      <div className="fp162-bars" style={{ gridTemplateColumns: `repeat(${values.length}, minmax(38px, 1fr))` }}>
        {values.map((value, index) => {
          const height = 10 + Math.round(((value - min) / span) * BAR_MAX_H)
          const inWindow = index >= step.lo && index <= step.hi
          const cls = [
            'fp162-bar',
            step.result === index ? 'is-peak' : '',
            step.mid === index ? 'is-mid' : '',
            !inWindow && step.result == null ? 'is-outside' : '',
          ].join(' ')
          return <div key={index} className="fp162-col">
            <div className={cls} style={{ height }} />
            <div className="fp162-val">{value}</div>
            <div className="fp162-idx">{index}</div>
          </div>
        })}
      </div>
    </div>
    <p className="fp162-status" role="status">
      {comparison ? `Compare ${comparison}.` : step.result != null ? `Peak at index ${step.result}.` : `Window ${step.lo} to ${step.hi}.`}
    </p>
    <style>{`
      .fp162-scene{display:flex;flex-direction:column;gap:10px}
      .fp162-scroll{overflow-x:auto}
      .fp162-bars{display:grid;gap:0;width:max-content;min-width:100%;align-items:end}
      .fp162-col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
      .fp162-bar{width:70%;min-height:8px;border-radius:4px 4px 0 0;background:#c4b5fd;border:1px solid #7c3aed;transition:opacity .2s;color:#0f172a;}
      .fp162-bar.is-mid{background:#a78bfa;outline:2px solid #6d28d9}
      .fp162-bar.is-peak{background:#22c55e;border-color:#15803d}
      .fp162-bar.is-outside{opacity:.3}
      .fp162-val{font-size:12px;font-weight:700;margin-top:4px}
      .fp162-idx{font-size:11px;color:var(--text-muted)}
      .fp162-status{margin:0;font-size:13px}
    `}</style>
  </div>
}
