// Unique scene for Problem 395: the whole string, the piece being solved, per-character counts
// against k, and the recursion stack of pieces. It reads only the frame it is given.
export default function Problem395Scene({ run, step }) {
  const { s, k } = run.input
  const rare = step.bad
  return <div className="lsk-scene">
    <section aria-label="Whole string">
      <h4>String s (k = {k})</h4>
      <div className="lsk-chars">
        {[...s].map((ch, index) => <span key={index} className={`lsk-char${rare === ch ? ' lsk-char--rare' : ''}`}>{ch}</span>)}
      </div>
    </section>
    <section aria-label="Current piece">
      <h4>Current piece (depth {step.depth})</h4>
      <div className="lsk-piece">{step.text === '' ? <span className="lsk-empty">empty piece</span> : step.text}</div>
    </section>
    <section aria-label="Counts against k">
      <h4>Counts against k</h4>
      <div className="lsk-counts">
        {step.counts === null ? <span className="lsk-empty">not counted yet</span>
          : step.counts.map(({ ch, n }) => <div key={ch} className={`lsk-count${n >= k ? ' lsk-count--ok' : ' lsk-count--low'}`}>
            <strong>{ch}</strong><span>{n} {n >= k ? 'meets k' : `below k (${k})`}</span>
          </div>)}
      </div>
    </section>
    <section aria-label="Recursion stack">
      <h4>Recursion stack</h4>
      <div className="lsk-stack">
        {step.callStack.map((entry, index) => <div key={index} className={`lsk-frame${index === step.callStack.length - 1 ? ' lsk-frame--top' : ''}`}>
          <span>depth {entry.depth}</span><span className="lsk-mono">"{entry.text}"</span>
        </div>)}
      </div>
      <div className="lsk-best">Best so far: <strong>{step.best}</strong></div>
    </section>
    <style>{`
      .lsk-scene{display:flex;flex-direction:column;gap:12px}
      .lsk-scene h4{margin:0 0 6px;font-size:12px}
      .lsk-chars{display:flex;flex-wrap:wrap;gap:3px}
      .lsk-char{width:24px;height:24px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:1px solid var(--border);font:700 12px monospace;color:#111827;background:#f3f4f6}
      .lsk-char--rare{background:#fecaca;border:2px solid #ef4444;color:#0f172a;}
      .lsk-piece{padding:8px;border-radius:6px;background:#dbeafe;font:700 13px monospace;word-break:break-all;color:#111827}
      .lsk-counts{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px}
      .lsk-count{display:flex;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:4px;font-size:12px;border:1px solid var(--border)}
      .lsk-count--ok{background:#dcfce7;color:#0f172a;}
      .lsk-count--low{background:#fee2e2;color:#0f172a;}
      .lsk-stack{display:flex;flex-direction:column;gap:4px}
      .lsk-frame{display:flex;justify-content:space-between;gap:8px;padding:4px 8px;border-radius:4px;border:1px solid var(--border);font-size:12px}
      .lsk-frame--top{border:2px solid #3b82f6}
      .lsk-mono{font-family:monospace;word-break:break-all}
      .lsk-best{margin-top:6px;font-size:12px}
      .lsk-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
