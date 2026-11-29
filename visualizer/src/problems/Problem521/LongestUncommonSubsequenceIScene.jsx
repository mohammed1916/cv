// Unique scene for Problem 521: two string cards with a length bar and an identity check.
export default function LongestUncommonSubsequenceIScene({ run, step }) {
  const { a, b } = run.input
  const max = Math.max(a.length, b.length, 1)
  const strings = [{ label: 'String A', text: a, length: a.length }, { label: 'String B', text: b, length: b.length }]
  const equal = step.equal
  return <div className="lus1-scene">
    <section aria-label="Strings and lengths">
      {strings.map(item => <div key={item.label} className="lus1-row">
        <span className="lus1-label">{item.label}</span>
        <code className="lus1-word">"{item.text}"</code>
        <div className="lus1-bar" aria-hidden="true"><div style={{ width: `${(item.length / max) * 100}%` }} /></div>
        <span className="lus1-len">{item.length}</span>
      </div>)}
    </section>
    <div className={`lus1-check ${equal === null ? '' : equal ? 'lus1-check--same' : 'lus1-check--diff'}`} role="status">
      {equal === null ? 'Identity check pending' : equal ? 'Identical strings: no uncommon subsequence' : 'Different strings: the longer one is uncommon'}
    </div>
    <div className="lus1-result">
      <span>Answer</span>
      <strong>{step.result === null ? '...' : step.result}</strong>
    </div>
    <style>{`
      .lus1-scene{display:flex;flex-direction:column;gap:12px}
      .lus1-row{display:grid;grid-template-columns:72px 1fr 1fr 28px;gap:8px;align-items:center;font-size:12px}
      .lus1-word{font-weight:700;overflow-wrap:anywhere}
      .lus1-bar{height:10px;background:var(--surface2);border-radius:5px;overflow:hidden}
      .lus1-bar div{height:100%;background:#f59e0b;transition:width .2s}
      .lus1-check{padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px;font-weight:600}
      .lus1-check--same{background:#fee2e2;border-color:#ef4444;color:#0f172a;}
      .lus1-check--diff{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .lus1-result{display:flex;justify-content:space-between;align-items:center;padding:10px;border:2px solid #f59e0b;border-radius:6px;font-size:12px}
      .lus1-result strong{font-size:22px}
    `}</style>
  </div>
}
