// Unique scene for Problem 165: two revision rails aligned by index. The current index is
// highlighted, missing revisions are shown as implied 0, and the deciding pair is named in text.
export default function CompareVersionNumbersScene({ run, step }) {
  const count = Math.max(step.parts1.length, step.parts2.length)
  const cells = Array.from({ length: count }, (_, index) => index)
  const relation = step.a != null && step.b != null
    ? (BigInt(step.a) < BigInt(step.b) ? '<' : BigInt(step.a) > BigInt(step.b) ? '>' : '=')
    : null
  const rail = (label, revisions, parts) => <div className="cv-rail" aria-label={label}>
    <strong>{label}</strong>
    <div className="cv-cells">
      {cells.map(index => {
        const present = index < revisions.length
        const current = step.i === index
        return <span key={index} className={`cv-cell${current ? ' cv-cell--current' : ''}${present ? '' : ' cv-cell--implied'}`}>
          <small>[{index}]</small>
          <b>{present ? revisions[index] : '0'}</b>
          {!present && <em>implied</em>}
        </span>
      })}
    </div>
  </div>
  return <div className="cv-scene">
    {rail('version1', step.rev1, step.parts1)}
    {rail('version2', step.rev2, step.parts2)}
    {step.i != null && step.a != null && <p className="cv-compare" role="status">
      Index {step.i}: {step.a} {relation} {step.b}
    </p>}
    {step.result != null && <p className="cv-result">Result: {step.result}</p>}
    <p className="cv-note" role="status">{step.message}</p>
    <style>{`
      .cv-scene{display:flex;flex-direction:column;gap:10px}
      .cv-rail strong{font-size:12px}
      .cv-cells{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
      .cv-cell{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px;border:1px solid #93c5fd;border-radius:6px;background:#eff6ff;color:#0f172a;}
      .cv-cell small{font-size:10px;color:var(--text-muted)}
      .cv-cell b{font-size:15px}
      .cv-cell em{font-size:10px;font-style:normal;color:var(--text-muted)}
      .cv-cell--implied{border-style:dashed;background:transparent}
      .cv-cell--current{background:#fde68a;border-color:#b45309;border-width:2px;color:#0f172a;}
      .cv-compare{margin:0;font-weight:700}
      .cv-result{margin:0;font-weight:700;color:#15803d}
      .cv-note{margin:0;font-size:13px}
    `}</style>
  </div>
}
