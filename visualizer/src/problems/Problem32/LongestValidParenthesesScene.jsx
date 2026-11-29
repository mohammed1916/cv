// Unique scene for Problem 32: the bracket strip with the current index, the index stack, and the
// measured span. It reads only the frame it is given, so seeking backward needs no history.
export default function LongestValidParenthesesScene({ run, step }) {
  const chars = [...run.input]
  const stack = step.stack
  const topIndex = stack.length > 0 ? stack[stack.length - 1] : null
  return <div className="lvp-scene">
    <section aria-label="Brackets">
      <h4>s {step.charIdx >= 0 ? `· current index ${step.charIdx}` : ''}</h4>
      {chars.length === 0
        ? <span className="lvp-empty">empty string: the answer is 0</span>
        : <div className="lvp-strip">
            {chars.map((ch, index) => {
              const current = index === step.charIdx
              const matched = step.stack.indexOf(index) === -1 && index < (step.charIdx >= 0 ? step.charIdx + 1 : 0)
              return <span key={index} className={`lvp-ch${ch === '(' ? ' lvp-ch--open' : ' lvp-ch--close'}${current ? ' lvp-ch--current' : ''}${matched && ch === ')' ? ' lvp-ch--settled' : ''}`}>
                <i>{index}</i>{ch}
              </span>
            })}
          </div>}
    </section>
    <div className="lvp-row">
      <section aria-label="Index stack" className="lvp-half">
        <h4>Index stack (top first)</h4>
        <div className="lvp-stack">
          {[...stack].reverse().map((value, position) => <span key={`${position}-${value}`}
            className={`lvp-slot${position === 0 ? ' lvp-slot--top' : ''}${value === -1 ? ' lvp-slot--base' : ''}`}>
            {value === -1 ? '-1 (base)' : value}{position === 0 ? ' ← top' : ''}
          </span>)}
        </div>
      </section>
      <section aria-label="Measurements" className="lvp-half">
        <h4>Measurements</h4>
        <div className="lvp-measure"><span>Best length</span><b>{step.maxLen}</b></div>
        <div className="lvp-measure"><span>Current span</span><b>{step.currentLen ?? '—'}</b></div>
        <div className="lvp-measure"><span>Top index</span><b>{topIndex ?? '—'}</b></div>
      </section>
    </div>
    {step.phase === 'done' && <p className="lvp-result" role="status">Longest valid length: {step.maxLen}</p>}
    <style>{`
      .lvp-scene{display:flex;flex-direction:column;gap:12px}
      .lvp-scene h4{margin:0 0 6px;font-size:12px}
      .lvp-strip{display:flex;flex-wrap:wrap;gap:4px;padding:8px 6px 4px;border-radius:4px;background:var(--surface)}
      .lvp-ch{position:relative;display:inline-flex;align-items:center;justify-content:center;width:26px;height:30px;border-radius:4px;font-family:monospace;font-weight:700;font-size:15px;color:var(--text)}
      .lvp-ch i{position:absolute;top:-13px;left:0;right:0;text-align:center;font-style:normal;font-size:9px;font-weight:400;color:var(--text-muted)}
      .lvp-ch--open{background:#dbeafe;color:#0f172a;}
      .lvp-ch--close{background:#fee2e2;color:#0f172a;}
      .lvp-ch--settled{box-shadow:inset 0 -3px 0 #22c55e}
      .lvp-ch--current{background:#fbbf24;outline:2px solid #d97706;color:#0f172a;}
      .lvp-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .lvp-half{min-width:0}
      .lvp-stack{display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:4px;background:var(--surface);min-height:60px}
      .lvp-slot{padding:4px 8px;border:1px solid #c7d2fe;border-radius:4px;background:#e0e7ff;font-family:monospace;font-size:12px;color:#1e1b4b}
      .lvp-slot--top{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .lvp-slot--base{background:#f3f4f6;border-style:dashed;color:#0f172a;}
      .lvp-measure{display:flex;justify-content:space-between;padding:4px 6px;border:1px solid var(--border);border-radius:4px;font-size:12px;margin-bottom:4px}
      .lvp-measure b{font-family:monospace}
      .lvp-empty{color:var(--text-muted);font-size:12px}
      .lvp-result{margin:0;font-weight:700;font-size:16px}
      @media (max-width: 640px){.lvp-row{grid-template-columns:1fr}}
    `}</style>
  </div>
}
