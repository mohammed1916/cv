// Shared comparison view for step-by-step mode. A frame that compares two values carries
//   compare: { left: {label, value}, right: {label, value}, op: '<' | '<=' | '>' | '>=' | '=' | '≠', verdict }
// The strip shows both values side by side and the outcome, so the learner sees what is compared and why it matters.
const OPS = { '<': 'is less than', '<=': 'is at most', '>': 'is more than', '>=': 'is at least', '=': 'equals', '≠': 'differs from' };

export function compareSentence({ left, right, op, verdict }) {
  const relation = OPS[op] ?? op;
  const head = `${left.label} ${left.value} ${relation} ${right.label} ${right.value}.`;
  return verdict ? `${head} ${verdict}` : head;
}

export default function CompareStrip({ compare }) {
  const { left, right, op, verdict } = compare;
  return <figure className="compare-strip" aria-label="Comparison">
    <div className="compare-strip__sides">
      <span className="compare-strip__side compare-strip__side--left"><small>{left.label}</small><strong>{String(left.value)}</strong></span>
      <span className="compare-strip__op" aria-hidden="true">{op}</span>
      <span className="compare-strip__side compare-strip__side--right"><small>{right.label}</small><strong>{String(right.value)}</strong></span>
    </div>
    {verdict && <figcaption className="compare-strip__verdict">{verdict}</figcaption>}
    <style>{`
      .compare-strip{margin:0;display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:8px;border:1px solid var(--border,#cbd5e1);background:var(--surface,#fff);color:#0f172a}
      .compare-strip__sides{display:flex;align-items:center;justify-content:center;gap:10px}
      .compare-strip__side{display:flex;flex-direction:column;align-items:center;min-width:88px;padding:6px 10px;border-radius:6px;background:#e2e8f0}
      .compare-strip__side--left{background:#bae6fd}
      .compare-strip__side--right{background:#fde68a}
      .compare-strip__side small{font-size:11px;font-weight:700;color:#334155}
      .compare-strip__side strong{font-family:ui-monospace,monospace;font-size:16px}
      .compare-strip__op{font-size:20px;font-weight:800}
      .compare-strip__verdict{font-size:13px;line-height:1.4;text-align:center}
    `}</style>
  </figure>;
}
