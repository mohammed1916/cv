// Unique scene for Problem 539: a 24-hour axis from midnight to midnight. Times are dots, the gap under
// comparison is highlighted, and the wrap-around gap is drawn as two pieces that meet at midnight.

const DAY = 1440

function hhmm(minute) {
  return `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`
}

function percent(minute) {
  return `${(minute / DAY) * 100}%`
}

export default function DayClockScene({ run, step }) {
  const minutes = step.minutes ?? []
  const current = step.i !== null && step.sorted
  const pairStart = current ? minutes[step.i] : null
  const pairEnd = current ? minutes[step.i + 1] : null
  const wrapFrom = step.phase === 'wrap' || step.phase === 'done' ? minutes.at(-1) : null
  const wrapTo = step.phase === 'wrap' || step.phase === 'done' ? minutes[0] : null

  return <div className="dc-scene">
    <section aria-label="Input times">
      <h4>Input times (as given)</h4>
      <div className="dc-chips">
        {run.input.map((time, index) => <span key={`${index}-${time}`} className="dc-chip">{time}</span>)}
      </div>
    </section>
    <section aria-label="Midnight-to-midnight axis">
      <h4>24-hour circle, unrolled from 00:00 to 24:00</h4>
      <div className="dc-axis">
        <div className="dc-line" />
        {minutes.map((minute, index) => (
          <span key={`${index}-${minute}`} className={`dc-dot${pairStart === minute || pairEnd === minute ? ' dc-dot--pair' : ''}`}
            style={{ left: percent(minute) }} title={hhmm(minute)}>
            <small>{hhmm(minute)}</small>
          </span>
        ))}
        {pairStart !== null && pairEnd !== null && (
          <span className="dc-gap" style={{ left: percent(pairStart), width: percent(pairEnd - pairStart) }} />
        )}
        {wrapFrom !== null && wrapTo !== null && <>
          <span className="dc-gap dc-gap--wrap" style={{ left: percent(wrapFrom), width: percent(DAY - wrapFrom) }} />
          <span className="dc-gap dc-gap--wrap" style={{ left: '0%', width: percent(wrapTo) }} />
        </>}
        <span className="dc-mark" style={{ left: '0%' }}>00:00</span>
        <span className="dc-mark dc-mark--end">24:00</span>
      </div>
    </section>
    <section aria-label="Gap readout">
      <h4>Gap readout</h4>
      <div className="dc-readout">
        <div><span>Pair gap</span><strong>{step.diff === null ? '–' : step.diff}</strong></div>
        <div><span>Wrap gap</span><strong>{step.wrap === null ? '–' : step.wrap}</strong></div>
        <div><span>Best so far</span><strong>{step.best === null ? '∞' : step.best}</strong></div>
      </div>
    </section>
    <style>{`
      .dc-scene{display:flex;flex-direction:column;gap:12px}
      .dc-scene h4{margin:0 0 6px;font-size:12px}
      .dc-chips{display:flex;gap:4px;flex-wrap:wrap}
      .dc-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-family:monospace;font-size:12px}
      .dc-axis{position:relative;height:84px;margin:0 8px}
      .dc-line{position:absolute;left:0;right:0;top:40px;height:4px;border-radius:2px;background:var(--border)}
      .dc-dot{position:absolute;top:34px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#64748b;border:2px solid var(--surface2)}
      .dc-dot--pair{background:#0ea5e9;transform:scale(1.3)}
      .dc-dot small{position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:10px;white-space:nowrap;font-family:monospace}
      .dc-gap{position:absolute;top:36px;height:10px;background:rgba(14,165,233,.45);border-radius:3px}
      .dc-gap--wrap{background:rgba(245,158,11,.5)}
      .dc-mark{position:absolute;top:58px;font-size:10px;color:var(--text-muted);transform:translateX(-50%);font-family:monospace}
      .dc-mark--end{transform:translateX(-100%)}
      .dc-readout{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .dc-readout div{padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:11px;color:var(--text-muted)}
      .dc-readout strong{display:block;font-family:monospace;font-size:18px;color:var(--text)}
    `}</style>
  </div>
}
