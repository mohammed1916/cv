// Visual for the wraparound string: the letter cursor, the run length, and the best run per letter.
const LETTERS = Array.from({ length: 26 }, (_, index) => String.fromCharCode(97 + index))

export default function Problem467Scene({ run, step }) {
  const s = run.input
  const current = step.phase === 'done' ? -1 : step.i
  const activeLetter = step.letter
  const sum = step.best.reduce((total, value) => total + value, 0)

  return (
    <div className="wrap-scene">
      <section aria-label="Wraparound string">
        <h4>String s (cursor at the current letter)</h4>
        <div className="wrap-row">
          {[...s.slice(0, 40)].map((letter, index) => {
            const status = index === current ? 'current' : index < current ? 'seen' : 'ahead'
            return (
              <span key={index} className={`wrap-cell wrap-cell--${status}`}>
                <small>{index}</small>{letter}
              </span>
            )
          })}
          {s.length > 40 && <span className="wrap-more">…{s.length - 40} more letters not shown</span>}
        </div>
      </section>

      <section aria-label="Best run per letter">
        <h4>Best run ending with each letter</h4>
        <div className="wrap-grid">
          {LETTERS.map((letter, index) => {
            const value = step.best[index]
            const highlight = letter === activeLetter ? ' wrap-letter--active' : ''
            return (
              <div key={letter} className={`wrap-letter${highlight}${value > 0 ? ' wrap-letter--filled' : ''}`}>
                <strong>{letter}</strong>
                <span>{value}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section aria-label="Run and total" className="wrap-totals">
        <div><span>Current run</span><strong>{step.run}</strong></div>
        <div><span>Sum of best runs</span><strong>{sum}</strong></div>
      </section>

      <p role="status" className="wrap-message">{step.message}</p>

      <style>{`
        .wrap-scene{display:flex;flex-direction:column;gap:12px}
        .wrap-scene h4{margin:0 0 6px;font-size:12px}
        .wrap-row{display:flex;gap:4px;flex-wrap:wrap;align-items:flex-end}
        .wrap-cell{display:inline-flex;flex-direction:column;align-items:center;min-width:26px;padding:5px 6px;border:2px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700;background:var(--surface2)}
        .wrap-cell small{font-size:10px;font-weight:400;color:var(--text-muted)}
        .wrap-cell--seen{background:#d1fae5;border-color:#10b981;color:#047857}
        .wrap-cell--current{background:#fef08a;border-color:#eab308;color:#854d0e;transform:scale(1.12)}
        .wrap-more{font-size:12px;color:var(--text-muted)}
        .wrap-grid{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:4px}
        .wrap-letter{display:flex;flex-direction:column;align-items:center;padding:4px 2px;border:1px solid var(--border);border-radius:4px;font-size:11px}
        .wrap-letter--filled{background:#ecfdf5;border-color:#34d399;color:#0f172a;}
        .wrap-letter--active{background:#fef08a;border:2px solid #eab308;font-weight:700;color:#0f172a;}
        .wrap-totals{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
        .wrap-totals div{display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
        .wrap-totals strong{font-size:18px;color:#0c865d}
        .wrap-message{font-size:12px;margin:0;padding:8px;border-radius:4px;background:var(--surface)}
      `}</style>
    </div>
  )
}
