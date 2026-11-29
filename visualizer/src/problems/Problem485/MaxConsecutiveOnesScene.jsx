// Unique scene for Problem 485: the bit row with the cursor, the current run and the best run.
// It reads only the frame it is given, so seeking backward needs no history.
export default function MaxConsecutiveOnesScene({ run, step }) {
  const bits = run.input
  const inCurrent = index => step.runStart != null && step.index != null && index >= step.runStart && index <= step.index && bits[index] === 1
  const inBest = index => step.bestRange != null && index >= step.bestRange.start && index <= step.bestRange.end
  return <div className="mc-scene">
    <section aria-label="Binary array">
      <h4>Bits (cursor on the bit being read)</h4>
      <div className="mc-bits">
        {bits.map((bit, index) => {
          const classes = ['mc-bit', bit === 1 ? 'mc-bit--one' : 'mc-bit--zero']
          if (inBest(index)) classes.push('mc-bit--best')
          if (inCurrent(index)) classes.push('mc-bit--run')
          if (step.index === index) classes.push('mc-bit--cursor')
          return <div key={index} className={classes.join(' ')}>
            <span>{bit}</span><small>{index}</small>
          </div>
        })}
      </div>
      <div className="mc-legend"><span className="mc-swatch mc-swatch--run" /> current run <span className="mc-swatch mc-swatch--best" /> best run</div>
    </section>
    <section aria-label="Algorithm state">
      <div className="mc-facts">
        <div><b>cursor</b><span>{step.index ?? '—'}</span></div>
        <div><b>current</b><span>{step.current}</span></div>
        <div className={step.newBest ? 'mc-fact--new' : ''}><b>best</b><span>{step.best}</span></div>
      </div>
      {step.bestRange && <p className="mc-note">Best run covers indices {step.bestRange.start} to {step.bestRange.end}, length {step.bestRange.end - step.bestRange.start + 1}.</p>}
    </section>
    <style>{`
      .mc-scene{display:flex;flex-direction:column;gap:12px}
      .mc-scene h4{margin:0 0 6px;font-size:12px}
      .mc-bits{display:flex;flex-wrap:wrap;gap:4px;padding:8px;border-radius:6px;background:var(--surface)}
      .mc-bit{width:34px;display:flex;flex-direction:column;align-items:center;border:2px solid;border-radius:4px;font-weight:700;font-family:monospace}
      .mc-bit span{padding:5px 0}
      .mc-bit small{font-size:9px;font-weight:400;color:var(--text-muted);padding-bottom:2px}
      .mc-bit--one{border-color:#10b981;background:#f0fdf4;color:#166534}
      .mc-bit--zero{border-color:#94a3b8;background:#f1f5f9;color:#475569}
      .mc-bit--run{box-shadow:0 0 0 3px #bfdbfe inset}
      .mc-bit--best{background:#fde68a !important;border-color:#f59e0b !important;color:#0f172a;}
      .mc-bit--cursor{outline:3px solid #7c3aed}
      .mc-legend{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:var(--text-muted)}
      .mc-swatch{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--border)}
      .mc-swatch--run{background:#bfdbfe;color:#0f172a;}
      .mc-swatch--best{background:#fde68a;color:#0f172a;}
      .mc-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
      .mc-facts div{display:flex;flex-direction:column;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .mc-facts b{font-size:11px;font-weight:600;color:var(--text-muted)}
      .mc-facts span{font-family:monospace;font-weight:700;font-size:15px}
      .mc-fact--new{border-color:#10b981 !important;background:#ecfdf5;color:#0f172a;}
      .mc-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
