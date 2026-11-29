// Unique scene for Problem 394: the input with the current character, the stack of
// saved (count, prefix) groups, and the current text with its pending multiplier.
// It reads only the frame it is given, so seeking backward needs no history.
export default function Problem394Scene({ run, step }) {
  const input = run.input
  return <div className="ds-scene">
    <section aria-label="Input characters">
      <h4>Input</h4>
      <div className="ds-chars">
        {[...input].map((ch, index) => {
          const kind = /\d/.test(ch) ? 'digit' : ch === '[' || ch === ']' ? 'bracket' : 'letter'
          const current = index === step.index
          return <span key={index} className={`ds-char ds-char--${kind}${current ? ' ds-char--current' : ''}`}>{ch}</span>
        })}
      </div>
    </section>
    <section aria-label="Stack of open groups">
      <h4>Stack of open groups (count, saved text)</h4>
      <div className="ds-stack">
        {step.stack.length === 0 ? <span className="ds-empty">empty</span>
          : step.stack.map((entry, index) => <div key={index} className={`ds-group${index === step.stack.length - 1 ? ' ds-group--top' : ''}`}>
            <span>count {entry.count}</span><span>"{entry.prefix}"</span>
          </div>)}
      </div>
    </section>
    <section aria-label="Current text">
      <div className="ds-pair">
        <div><span>Current text</span><strong className="ds-mono">"{step.current}"</strong></div>
        <div><span>Pending count</span><strong>{step.count}</strong></div>
      </div>
    </section>
    <style>{`
      .ds-scene{display:flex;flex-direction:column;gap:12px}
      .ds-scene h4{margin:0 0 6px;font-size:12px}
      .ds-chars{display:flex;flex-wrap:wrap;gap:4px}
      .ds-char{min-width:26px;text-align:center;padding:4px 6px;border-radius:4px;border:1px solid var(--border);font:700 13px monospace;color:#111827}
      .ds-char--digit{background:#dbeafe;color:#0f172a;}
      .ds-char--bracket{background:#fecaca;color:#0f172a;}
      .ds-char--letter{background:#dcfce7;color:#0f172a;}
      .ds-char--current{border:3px solid #0ea5e9}
      .ds-stack{display:flex;gap:6px;flex-wrap:wrap;min-height:44px;align-items:flex-end}
      .ds-group{display:flex;flex-direction:column;gap:2px;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font:12px monospace}
      .ds-group--top{border:2px solid #3b82f6}
      .ds-empty{color:var(--text-muted);font-size:12px}
      .ds-pair{display:grid;grid-template-columns:2fr 1fr;gap:8px}
      .ds-pair div{padding:8px;border-radius:6px;border:1px solid var(--border);display:flex;flex-direction:column;gap:4px;font-size:12px}
      .ds-mono{font-family:monospace;word-break:break-all}
    `}</style>
  </div>
}
