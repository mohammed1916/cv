// Unique scene for Problem 365: the two jugs drawn to scale against the target, the Euclid
// remainder steps, and the final divisibility check. It reads only the frame it is given.
// It shows capacities and the gcd test, not a sequence of pours.
export default function Problem365Scene({ run, step }) {
  const { a, b, z } = run.input
  const total = Math.max(a + b, z, 1)
  const pct = value => `${(value / total) * 100}%`
  return <div className="p365-scene">
    <section aria-label="Jug capacities">
      <h4>Capacities to scale (total a + b = {a + b})</h4>
      <div className="p365-bars">
        <div className="p365-bar"><span>Jug a</span><div className="p365-track"><div className="p365-fill p365-fill--a" style={{ width: pct(a) }} /></div><b>{a}</b></div>
        <div className="p365-bar"><span>Jug b</span><div className="p365-track"><div className="p365-fill p365-fill--b" style={{ width: pct(b) }} /></div><b>{b}</b></div>
        <div className="p365-bar"><span>Target z</span><div className="p365-track"><div className={`p365-fill ${step.verdict === false ? 'p365-fill--no' : 'p365-fill--z'}`} style={{ width: pct(z) }} /></div><b>{z}</b></div>
      </div>
    </section>
    {step.euclid && <section aria-label="Euclid steps">
      <h4>Euclid: (x, y) pairs</h4>
      <div className="p365-row">
        <span className="p365-chip">({a}, {b})</span>
        {step.euclid.map((pair, index) => <span key={index} className="p365-chip">{pair.x} mod {pair.y} = {pair.remainder}</span>)}
        {step.gcd !== null && <span className="p365-chip p365-chip--gcd">gcd = {step.gcd}</span>}
      </div>
    </section>}
    {step.remainder !== null && <p className="p365-caption">z mod gcd = {z} mod {step.gcd} = {step.remainder}</p>}
    <div className={`p365-verdict${step.verdict === null ? '' : step.verdict ? ' p365-verdict--yes' : ' p365-verdict--no'}`} role="status">
      {step.verdict === null ? 'Verdict pending' : step.verdict ? 'Measurable' : 'Not measurable'}
    </div>
    <style>{`
      .p365-scene{display:flex;flex-direction:column;gap:12px}
      .p365-scene h4{margin:0 0 6px;font-size:12px}
      .p365-bars{display:flex;flex-direction:column;gap:6px}
      .p365-bar{display:grid;grid-template-columns:70px 1fr 36px;gap:8px;align-items:center;font-size:12px}
      .p365-track{height:16px;border:1px solid var(--border);border-radius:4px;background:var(--surface);overflow:hidden}
      .p365-fill{height:100%}
      .p365-fill--a{background:#38bdf8}
      .p365-fill--b{background:#818cf8}
      .p365-fill--z{background:#22c55e}
      .p365-fill--no{background:#ef4444}
      .p365-row{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .p365-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px;background:var(--surface2)}
      .p365-chip--gcd{border-color:#0ea5e9;background:#e0f2fe;font-weight:700;color:#0f172a;}
      .p365-caption{margin:0;font-size:12px;color:var(--text-muted)}
      .p365-verdict{padding:10px;border-radius:6px;border:2px solid var(--border);text-align:center;font-weight:700}
      .p365-verdict--yes{border-color:#86efac;background:#dcfce7;color:#15803d}
      .p365-verdict--no{border-color:#fca5a5;background:#fee2e2;color:#991b1b}
    `}</style>
  </div>
}
