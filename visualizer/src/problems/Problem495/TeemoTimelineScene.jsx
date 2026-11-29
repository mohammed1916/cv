// Unique scene for Problem 495: a timeline where each attack draws its full poison window,
// and the part that is actually counted (not overridden by the next attack) is highlighted.
// Reads only the frame and the run input.
export default function TeemoTimelineScene({ run, step }) {
  const { timeSeries, duration } = run.input
  const low = timeSeries.length ? timeSeries[0] : 0
  const high = timeSeries.length ? timeSeries[timeSeries.length - 1] + duration : 1
  const span = Math.max(1, high - low)
  const pct = value => `${((value - low) / span) * 100}%`
  const width = value => `${Math.max(0, (value / span) * 100)}%`
  return <div className="tm-scene">
    <section aria-label="Attack timeline">
      <h4>Timeline (seconds {low} to {high})</h4>
      <div className="tm-rows">
        {timeSeries.map((t, index) => {
          const segment = step.segments.find(item => item.index === index)
          const pending = !segment
          const current = step.i === index
          return <div key={index} className={`tm-row${current ? ' tm-row--current' : ''}`}>
            <span className="tm-label">attack {t}</span>
            <div className="tm-track">
              {duration > 0 && <div className="tm-window" style={{ left: pct(t), width: width(duration) }} />}
              {segment && segment.counted > 0 && <div className="tm-counted" style={{ left: pct(t), width: width(segment.counted) }} />}
            </div>
            <span className="tm-value">{pending ? 'not yet' : `+${segment.counted}`}</span>
          </div>
        })}
      </div>
    </section>
    <div className="tm-total">
      <span>Poisoned seconds so far</span>
      <strong>{step.total}</strong>
    </div>
    <p className="tm-note">Pale bar: full {duration}-second window. Solid bar: the part counted before the next attack resets it.</p>
    <style>{`
      .tm-scene{display:flex;flex-direction:column;gap:12px}
      .tm-scene h4{margin:0 0 6px;font-size:12px}
      .tm-rows{display:flex;flex-direction:column;gap:6px}
      .tm-row{display:grid;grid-template-columns:90px 1fr 60px;gap:8px;align-items:center;font-size:12px}
      .tm-row--current .tm-label{font-weight:800;color:#0f766e}
      .tm-label{color:var(--text)}
      .tm-track{position:relative;height:18px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
      .tm-window{position:absolute;top:0;bottom:0;background:#ccfbf1;color:#0f172a;}
      .tm-counted{position:absolute;top:0;bottom:0;background:#14b8a6}
      .tm-value{font-family:monospace;font-weight:700;color:#0f766e;text-align:right}
      .tm-total{display:flex;gap:10px;align-items:baseline;padding:10px;border-radius:6px;background:#ccfbf1;border:1px solid #14b8a6;font-size:12px;color:#134e4a}
      .tm-total strong{font-family:monospace;font-size:18px;color:#0e8477}
      .tm-note{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
