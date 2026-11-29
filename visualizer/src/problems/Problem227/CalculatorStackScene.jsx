// Unique scene for Problem 227: the expression with a scan cursor, the deferred-term stack (the touched
// entry is labelled), and the current number and pending operator. It reads only the frame it is given.
export default function CalculatorStackScene({ run, step }) {
  const chars = [...run.input]
  const cursor = step.index
  return <div className="cs-scene">
    <section aria-label="Expression scan">
      <h4>Scan position (the cursor is the character being read)</h4>
      <div className="cs-strip">
        {chars.map((ch, index) => {
          const cls = index === cursor ? 'cs-char cs-char--cursor' : index < cursor ? 'cs-char cs-char--seen' : 'cs-char'
          return <span key={index} className={cls}>{ch === ' ' ? '␠' : ch}</span>
        })}
      </div>
      <p className="cs-hint">number = {step.num} · pending operator = '{step.op}'</p>
    </section>
    <section aria-label="Deferred terms">
      <h4>Stack of deferred terms (summed at the end)</h4>
      {step.stack.length === 0 ? <p className="cs-empty">Stack is empty.</p>
        : <div className="cs-stack">
          {step.stack.map((value, index) => <span key={index}
            className={`cs-item${index === step.touched ? ' cs-item--touched' : ''}${value < 0 ? ' cs-item--neg' : ''}`}>
            {value}{index === step.touched ? ' (changed now)' : ''}
          </span>)}
        </div>}
    </section>
    <p className="cs-running">Running sum of the stack: <b>{step.stack.reduce((a, b) => a + b, 0)}</b></p>
    {step.phase === 'done' && <p className="cs-final" role="status">Result = {run.result}</p>}
    <style>{`
      .cs-scene{display:flex;flex-direction:column;gap:12px}
      .cs-scene h4{margin:0 0 6px;font-size:12px}
      .cs-strip{display:flex;flex-wrap:wrap;gap:4px;padding:8px;border-radius:4px;background:var(--surface);min-height:40px}
      .cs-char{padding:4px 7px;border-radius:4px;background:#f3f4f6;color:#111827;font-weight:700;font-size:14px}
      .cs-char--seen{opacity:.45}
      .cs-char--cursor{background:#fbbf24;transform:scale(1.2);color:#0f172a;}
      .cs-hint{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .cs-stack{display:flex;gap:6px;flex-wrap:wrap;padding:8px;border-radius:4px;background:var(--surface);min-height:40px}
      .cs-item{padding:6px 10px;border:1px solid #06b6d4;border-radius:4px;background:#cffafe;color:#155e75;font-weight:700;font-size:12px}
      .cs-item--neg{border-color:#ef4444;background:#fee2e2;color:#991b1b}
      .cs-item--touched{border:2px solid #f59e0b}
      .cs-running{margin:0;font-size:13px}
      .cs-empty{margin:0;color:var(--text-muted);font-size:12px}
      .cs-final{padding:10px;border:2px solid #86efac;border-radius:6px;background:#f0fdf4;color:#15803d;font-weight:700;text-align:center;margin:0}
    `}</style>
  </div>
}
