// Unique scene for Problem 401: the hour LEDs (8,4,2,1) and minute LEDs (32..1) for the current
// candidate, the lit-count comparison, and the times recorded so far. Reads only the frame it is given.
const HOUR_WEIGHTS = [8, 4, 2, 1]
const MINUTE_WEIGHTS = [32, 16, 8, 4, 2, 1]

function LedRow({ weights, value, label }) {
  return <div className="bw-row" aria-label={label}>
    {weights.map(weight => {
      const lit = (value & weight) === weight
      return <div key={weight} className={`bw-led${lit ? ' bw-led--lit' : ''}`}>
        <span>{weight}</span>
      </div>
    })}
  </div>
}

export default function BinaryWatchScene({ run, step }) {
  const hour = step.h ?? 0
  const minute = step.m ?? 0
  const label = step.h === null ? 'no candidate yet' : `${hour}:${String(minute).padStart(2, '0')}`
  const total = 720
  return <div className="bw-scene">
    <section aria-label="Current candidate">
      <h4>Candidate {label}</h4>
      <div className="bw-face">
        <div><small>hours</small><LedRow weights={HOUR_WEIGHTS} value={hour} label="Hour LEDs" /></div>
        <div><small>minutes</small><LedRow weights={MINUTE_WEIGHTS} value={minute} label="Minute LEDs" /></div>
      </div>
      <p className="bw-count">
        {step.hBits !== null && step.mBits !== null
          ? <>lit: {step.hBits} + {step.mBits} = <b>{step.hBits + step.mBits}</b> (target <b>{run.input}</b>)</>
          : <>lit count for the hour: <b>{step.h !== null ? step.hBits : '-'}</b></>}
      </p>
    </section>
    <section aria-label="Recorded times">
      <h4>Recorded times ({step.times.length})</h4>
      <div className="bw-times">
        {step.times.length === 0 ? <span className="bw-empty">none yet</span>
          : step.times.map((time, index) => <span key={time} className={index === step.times.length - 1 && step.phase === 'match_found' ? 'bw-time bw-time--new' : 'bw-time'}>{time}</span>)}
      </div>
    </section>
    <section aria-label="Progress">
      <div className="bw-progress"><div style={{ width: `${(step.checked / total) * 100}%` }} /></div>
      <small>{step.checked} of {total} candidates checked</small>
    </section>
    <style>{`
      .bw-scene{display:flex;flex-direction:column;gap:12px}
      .bw-scene h4{margin:0 0 6px;font-size:12px}
      .bw-face{display:flex;flex-direction:column;gap:8px}
      .bw-face small{display:block;color:var(--text-muted);font-size:11px;margin-bottom:2px}
      .bw-row{display:flex;gap:6px;flex-wrap:wrap}
      .bw-led{width:40px;height:30px;border-radius:15px;display:flex;align-items:center;justify-content:center;background:var(--border);font-size:11px;font-weight:700;color:#334155}
      .bw-led--lit{background:#10b981;color:#052e16}
      .bw-count{margin:4px 0 0;font-size:13px}
      .bw-times{display:flex;flex-wrap:wrap;gap:6px;max-height:160px;overflow:auto}
      .bw-time{padding:4px 8px;border-radius:4px;background:var(--border);font-family:monospace;font-weight:700;color:#047857}
      .bw-time--new{outline:2px solid #10b981}
      .bw-empty{color:var(--text-muted);font-size:12px}
      .bw-progress{height:6px;background:var(--border);border-radius:3px;overflow:hidden}
      .bw-progress div{height:100%;background:#10b981}
    `}</style>
  </div>
}
