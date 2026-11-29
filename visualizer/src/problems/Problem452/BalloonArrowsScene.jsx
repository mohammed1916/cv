// Unique scene for Problem 452: balloons drawn on one shared axis, with the current arrow as a line
// and the balloons it covers highlighted. It reads only the frame it is given.
export default function BalloonArrowsScene({ run, step }) {
  const balloons = step.balloons
  const lo = Math.min(...balloons.map(([start]) => start), step.arrow ?? Infinity)
  const hi = Math.max(...balloons.map(([, end]) => end), step.arrow ?? -Infinity)
  const span = Math.max(1, hi - lo)
  const pct = x => `${((x - lo) / span) * 100}%`
  const covered = new Set(step.sorted ? step.group : [])
  return <div className="ba-scene">
    <section aria-label="Balloon intervals">
      <h4>Balloons {step.sorted ? '(sorted by right end)' : '(input order)'}</h4>
      <div className="ba-rows">
        {balloons.map(([start, end], i) => {
          const tone = i === step.current ? ' ba-bar--current' : covered.has(i) ? ' ba-bar--covered' : ''
          return <div key={i} className="ba-row">
            <span className="ba-label">[{start},{end}]</span>
            <div className="ba-track">
              <div className={`ba-bar${tone}`} style={{ left: pct(start), width: `${((end - start) / span) * 100}%` }} />
              {step.arrow !== null && <div className="ba-arrow" style={{ left: pct(step.arrow) }} />}
            </div>
          </div>
        })}
      </div>
      <div className="ba-axis"><span>{lo}</span><span>{hi}</span></div>
    </section>
    <section aria-label="Arrow count">
      <h4>Arrows</h4>
      <div className="ba-count">
        <strong>{step.arrows}</strong>
        <span>{step.arrow !== null ? ` shot so far · last arrow at x = ${step.arrow}` : ' shot so far'}</span>
      </div>
      <p className="ba-note">Green balloons are popped by the current arrow (red line); yellow is the balloon being checked.</p>
    </section>
    <style>{`
      .ba-scene{display:flex;flex-direction:column;gap:12px}
      .ba-scene h4{margin:0 0 6px;font-size:12px}
      .ba-row{display:flex;align-items:center;gap:8px;height:26px}
      .ba-label{width:72px;flex:none;text-align:right;font-family:monospace;font-size:11px}
      .ba-track{position:relative;flex:1;height:100%;background:#f1f5f9;border-radius:3px;color:#0f172a;}
      .ba-bar{position:absolute;top:5px;height:16px;border-radius:3px;background:#bfdbfe;border:1px solid #3b82f6;color:#0f172a;}
      .ba-bar--covered{background:#86efac;border-color:#22c55e;color:#0f172a;}
      .ba-bar--current{background:#fef08a;border-color:#eab308;color:#0f172a;}
      .ba-arrow{position:absolute;top:0;bottom:0;width:2px;background:#dc2626}
      .ba-axis{display:flex;justify-content:space-between;padding-left:80px;font-size:10px;color:var(--text-muted)}
      .ba-count{font-size:13px}
      .ba-count strong{font-size:24px;color:#15803d;margin-right:6px}
      .ba-note{margin:4px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
