// Unique scene for Problem 224: the expression strip with a cursor, the stack of saved outer totals,
// and the running state. It reads only the frame it is given, so seeking backward needs no history.
export default function BasicCalculatorScene({ run, step }) {
  const chars = [...run.input]
  const cursor = step.index
  return <div className="bc-scene">
    <section aria-label="Expression">
      <h4>Expression (cursor on the character being read)</h4>
      <div className="bc-strip">
        {chars.map((ch, index) => {
          const cls = index === cursor ? 'bc-char bc-char--cursor' : index < cursor ? 'bc-char bc-char--seen' : 'bc-char'
          return <span key={index} className={cls}>{ch === ' ' ? '␠' : ch}</span>
        })}
      </div>
    </section>
    <div className="bc-grid">
      <section aria-label="Saved outer totals">
        <h4>Saved outer totals (top at the bottom)</h4>
        <div className="bc-stack">
          {step.stack.length === 0 ? <span className="bc-empty">empty</span>
            : step.stack.map((entry, index) => <span key={index} className="bc-saved">result {entry.result}, sign {entry.sign > 0 ? '+1' : '−1'}</span>)}
        </div>
      </section>
      <section aria-label="Running state">
        <h4>State</h4>
        <dl className="bc-state">
          <dt>result</dt><dd>{step.result}</dd>
          <dt>number</dt><dd>{step.num}</dd>
          <dt>sign</dt><dd>{step.sign > 0 ? '+1' : '−1'}</dd>
          <dt>phase</dt><dd>{step.phase}</dd>
        </dl>
      </section>
    </div>
    {step.phase === 'done' && <p className="bc-final" role="status">Result = {run.result}</p>}
    <style>{`
      .bc-scene{display:flex;flex-direction:column;gap:12px}
      .bc-scene h4{margin:0 0 6px;font-size:12px}
      .bc-strip{display:flex;flex-wrap:wrap;gap:4px;padding:8px;border-radius:4px;background:var(--surface);min-height:40px}
      .bc-char{padding:4px 7px;border-radius:4px;background:#f3f4f6;color:#111827;font-weight:700;font-size:14px}
      .bc-char--seen{opacity:.45}
      .bc-char--cursor{background:#fbbf24;transform:scale(1.2);color:#0f172a;}
      .bc-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .bc-stack{display:flex;flex-direction:column-reverse;gap:4px;min-height:48px;padding:8px;border-radius:4px;background:var(--surface)}
      .bc-saved{padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-size:12px;font-weight:700}
      .bc-state{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;font-size:12px}
      .bc-state dt{color:var(--text-muted)}
      .bc-state dd{margin:0;font-weight:700}
      .bc-empty{color:var(--text-muted);font-size:12px}
      .bc-final{padding:10px;border:2px solid #86efac;border-radius:6px;background:#f0fdf4;color:#15803d;font-weight:700;text-align:center;margin:0}
    `}</style>
  </div>
}
