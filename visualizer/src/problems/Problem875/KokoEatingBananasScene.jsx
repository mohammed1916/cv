// Unique scene for Problem 875: the speed range as a track with lo, mid and hi markers, and one
// column per pile showing how many hours that pile takes at the tested speed. It reads only the frame.
export default function KokoEatingBananasScene({ run, step }) {
  const { piles, h } = run.input
  const top = Math.max(...piles)
  const at = speed => (top <= 1 ? 0 : ((speed - 1) / (top - 1)) * 100)
  const MAX_CELLS = 12
  return <div className="kb-scene">
    <section aria-label="Speed range">
      <h4>Speed range [1, {top}]</h4>
      <div className="kb-track">
        <div className="kb-span" style={{ left: `${at(step.lo)}%`, width: `${Math.max(0, at(step.hi) - at(step.lo))}%` }} />
        <span className="kb-mark kb-mark--lo" style={{ left: `${at(step.lo)}%` }}>lo {step.lo}</span>
        <span className="kb-mark kb-mark--hi" style={{ left: `${at(step.hi)}%` }}>hi {step.hi}</span>
        {step.mid !== null && <span className="kb-mark kb-mark--mid" style={{ left: `${at(step.mid)}%` }}>mid {step.mid}</span>}
      </div>
    </section>
    <section aria-label="Hours per pile at the tested speed">
      <h4>{step.mid === null ? 'Piles (bananas)' : `Hours per pile at speed ${step.mid}`}</h4>
      <div className="kb-piles">
        {piles.map((pile, index) => {
          const hours = step.mid === null ? null : Math.ceil(pile / step.mid)
          const cells = hours === null ? 0 : Math.min(hours, MAX_CELLS)
          return <div key={index} className="kb-pile">
            <div className="kb-stack">
              {hours !== null && Array.from({ length: cells }, (_, cell) => <span key={cell} className="kb-hour" />)}
              {hours !== null && hours > MAX_CELLS && <small>+{hours - MAX_CELLS}</small>}
            </div>
            <b>{pile}</b>
            <span className="kb-hours-label">{hours === null ? 'pile' : `${hours} h`}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Total hours against the limit" className="kb-verdict">
      <div>Limit h = <strong>{h}</strong></div>
      <div>Total hours at speed {step.mid === null ? '—' : step.mid}: <strong>{step.hours === null ? '—' : step.hours}</strong></div>
      {step.fits !== null && <div className={step.fits ? 'kb-ok' : 'kb-bad'}>{step.fits ? 'Within the limit' : 'Too slow'}</div>}
    </section>
    <style>{`
      .kb-scene{display:flex;flex-direction:column;gap:12px}
      .kb-scene h4{margin:0 0 6px;font-size:12px}
      .kb-track{position:relative;height:44px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .kb-span{position:absolute;top:14px;height:12px;border-radius:4px;background:#dbeafe;color:#0f172a;}
      .kb-mark{position:absolute;top:0;transform:translateX(-50%);font-size:10px;font-weight:700;white-space:nowrap}
      .kb-mark--lo{top:2px;color:#1e40af}
      .kb-mark--hi{bottom:2px;color:#7c2d12}
      .kb-mark--mid{top:50%;margin-top:-9px;padding:0 3px;background:#0ea5e9;color:#fff;border-radius:3px}
      .kb-piles{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;min-height:120px}
      .kb-pile{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px}
      .kb-stack{display:flex;flex-direction:column-reverse;gap:2px;width:26px;min-height:8px;align-items:stretch}
      .kb-stack small{font-size:9px;text-align:center;color:var(--text-muted)}
      .kb-hour{height:9px;border-radius:2px;background:#f59e0b}
      .kb-hours-label{color:var(--text-muted);font-size:10px}
      .kb-verdict{display:flex;flex-direction:column;gap:4px;font-size:12px}
      .kb-ok{color:#15803d;font-weight:700}
      .kb-bad{color:#991b1b;font-weight:700}
    `}</style>
  </div>
}
