// Unique scene for Problem 481: the string grows by run lengths that it also contains.
// It reads only the frame it is given, so seeking backward needs no history.
export default function MagicalStringScene({ run, step }) {
  const n = run.input
  const s = step.s
  const ones = s.slice(0, n).filter(value => value === 1).length
  const readValue = step.count
  return <div className="ms-scene">
    <section aria-label="Magical string">
      <h4>Generated string (first {n} counted, {s.length} built)</h4>
      <div className="ms-tiles">
        {s.map((digit, index) => {
          const classes = ['ms-tile', `ms-tile--${digit}`]
          if (index >= n) classes.push('ms-tile--beyond')
          if (index === step.i) classes.push('ms-tile--read')
          if (step.appendFrom != null && index >= step.appendFrom && index < step.appendTo) classes.push('ms-tile--fresh')
          return <div key={index} className={classes.join(' ')}>
            <span>{digit}</span><small>{index}</small>
          </div>
        })}
      </div>
      <p className="ms-note">Grey tiles lie beyond n; they are built only because the last run can overshoot.</p>
    </section>
    <section aria-label="Pointer and digit">
      <div className="ms-facts">
        <div><b>read pointer i</b><span>{step.i}</span></div>
        <div><b>run length s[i]</b><span>{readValue ?? '—'}</span></div>
        <div><b>digit to append</b><span>{step.digit}</span></div>
        <div><b>1s counted</b><span>{ones}</span></div>
      </div>
    </section>
    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:12px}
      .ms-scene h4{margin:0 0 6px;font-size:12px}
      .ms-tiles{display:flex;flex-wrap:wrap;gap:3px;padding:8px;border-radius:6px;background:var(--surface);max-height:180px;overflow:auto}
      .ms-tile{width:28px;display:flex;flex-direction:column;align-items:center;border:2px solid;border-radius:4px;font-weight:700;font-size:12px}
      .ms-tile span{padding:3px 0}
      .ms-tile small{font-size:9px;font-weight:400;color:var(--text-muted);padding-bottom:2px}
      .ms-tile--1{border-color:#10b981;background:#f0fdf4;color:#166534}
      .ms-tile--2{border-color:#dc2626;background:#fee2e2;color:#991b1b}
      .ms-tile--beyond{opacity:.45}
      .ms-tile--read{outline:3px solid #f59e0b}
      .ms-tile--fresh{box-shadow:0 0 0 2px #0284c7 inset}
      .ms-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .ms-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
      .ms-facts div{display:flex;flex-direction:column;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .ms-facts b{font-size:11px;font-weight:600;color:var(--text-muted)}
      .ms-facts span{font-family:monospace;font-weight:700;font-size:15px}
    `}</style>
  </div>
}
