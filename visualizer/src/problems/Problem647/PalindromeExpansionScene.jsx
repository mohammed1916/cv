// Unique scene for Problem 647: the string as tiles, with the L/R pointers and the active
// palindrome range. Every value comes from the frame, so seeking backward is safe.
export default function PalindromeExpansionScene({ run, step }) {
  const s = run.input
  const hasRange = step.l >= 0 && step.r >= 0 && step.l < s.length && step.r < s.length
  const inRange = i => hasRange && i >= step.l && i <= step.r
  return <div className="pe-scene">
    <div className="pe-tiles" aria-label="String characters">
      {[...s].map((ch, i) => {
        const cls = ['pe-tile', inRange(i) ? 'pe-tile--range' : '', i === step.center ? 'pe-tile--centre' : ''].join(' ')
        const pointer = [i === step.l && hasRange ? 'L' : '', i === step.r && hasRange ? 'R' : '', i === step.center && !inRange(i) ? 'C' : ''].filter(Boolean).join('/')
        return <div key={i} className="pe-cell">
          <span className={cls}>{ch}</span>
          <span className="pe-index">{i}</span>
          <span className="pe-pointer">{pointer}</span>
        </div>
      })}
    </div>
    <div className="pe-metrics" role="status">
      <span>centre <strong>{step.center < 0 ? '–' : step.isEven ? `${step.center}/${step.center + 1}` : step.center}</strong></span>
      <span>L <strong>{hasRange ? step.l : '–'}</strong></span>
      <span>R <strong>{hasRange ? step.r : (step.r >= s.length && step.center >= 0 ? `${step.r} (past end)` : '–')}</strong></span>
      <span>count <strong>{step.count}</strong></span>
    </div>
    <section aria-label="Recent palindromes">
      <h4>Found palindromes ({step.foundCount}; latest {step.recent.length} shown)</h4>
      <div className="pe-found">
        {step.recent.length === 0 ? <span className="pe-empty">none yet</span>
          : step.recent.map((p, i) => <span key={`${p.l}-${p.r}-${i}`} className="pe-chip">{p.text} <small>({p.l}..{p.r})</small></span>)}
      </div>
    </section>
    <style>{`
      .pe-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .pe-scene h4{margin:0 0 6px;font-size:12px}
      .pe-tiles{display:flex;flex-wrap:wrap;gap:4px}
      .pe-cell{display:flex;flex-direction:column;align-items:center;min-width:30px}
      .pe-tile{display:inline-flex;align-items:center;justify-content:center;width:30px;height:32px;border:1px solid var(--border);border-radius:4px;font-weight:700;background:#f8fafc;color:#111827}
      .pe-tile--range{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}
      .pe-tile--centre{box-shadow:inset 0 -3px 0 #f59e0b}
      .pe-index{font-size:10px;color:var(--text-muted)}
      .pe-pointer{font-size:11px;font-weight:800;color:#7c3aed;min-height:14px}
      .pe-metrics{display:flex;flex-wrap:wrap;gap:12px;padding:6px 8px;border-radius:6px;background:var(--surface)}
      .pe-found{display:flex;flex-wrap:wrap;gap:6px;min-height:26px}
      .pe-chip{padding:3px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .pe-chip small{font-weight:400;color:var(--text-muted)}
      .pe-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
