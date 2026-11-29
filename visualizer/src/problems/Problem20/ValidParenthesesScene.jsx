import StackOperationView from '../../components/shared/StackOperationView'

// Unique scene for Problem 20: the bracket strip with the current position, and the stack of
// unmatched openers with the value just popped. Reads only the frame it is given.
export default function ValidParenthesesScene({ run, step }) {
  const chars = [...run.input]
  const verdict = step.phase === 'valid' ? 'success' : step.phase === 'invalid' ? 'fail' : ''
  return <div className="vp-scene">
    <h4>Bracket string</h4>
    {chars.length === 0
      ? <p className="vp-empty">The empty string has no brackets, so the stack stays empty.</p>
      : <div className="vp-strip" role="list" aria-label="Characters of the input">
        {chars.map((char, index) => {
          const current = step.i === index
          const done = step.i > index
          return <span key={index} role="listitem"
            className={`vp-char${current ? ' vp-char--current' : ''}${done ? ' vp-char--read' : ''}`}>
            {char}<small>{index}</small>
          </span>
        })}
      </div>}
    <section aria-label="Stack">
      <h4>Stack of unmatched openers</h4>
      <StackOperationView label="Stack" items={step.stack} popped={step.popped} emptyText="empty" />
    </section>
    <p className={`vp-verdict ${verdict}`} role="status">
      {step.expected ? `This closer needs '${step.expected}' on top of the stack.` : 'Reading left to right.'}
    </p>
    <style>{`
      .vp-scene{display:flex;flex-direction:column;gap:12px}
      .vp-scene h4{margin:0 0 6px;font-size:12px}
      .vp-strip{display:flex;flex-wrap:wrap;gap:6px}
      .vp-char{display:inline-flex;flex-direction:column;align-items:center;min-width:30px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-weight:700;font-size:16px;background:#f3f4f6;color:#111827}
      .vp-char small{font-size:9px;font-weight:500;color:var(--text-muted)}
      .vp-char--read{background:#e0e7ff;color:#0f172a;}
      .vp-char--current{background:#fbbf24;border-color:#d97706;transform:scale(1.1);color:#0f172a;}
      .vp-verdict{margin:0;font-size:13px}
      .vp-verdict.success{color:#15803d;font-weight:700}
      .vp-verdict.fail{color:#b91c1c;font-weight:700}
      .vp-empty{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
