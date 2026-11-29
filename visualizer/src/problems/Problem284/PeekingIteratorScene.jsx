// Unique scene for Problem 284: the underlying sequence with the buffered look-ahead cell,
// consumed cells, and the operation log. It reads only the frame it is given.
export default function PeekingIteratorScene({ run, step }) {
  const { values, ops } = run.input
  const buffered = step.buffer !== null
  const bufferIndex = buffered ? step.pulled - 1 : -1
  return <div className="pi-scene">
    <section aria-label="Underlying iterator">
      <h4>Underlying sequence</h4>
      <div className="pi-cells">
        {values.length === 0 && <span className="pi-empty">empty sequence</span>}
        {values.map((value, index) => {
          const consumed = index < step.pulled - (buffered ? 1 : 0)
          const isBuffer = index === bufferIndex
          const classes = ['pi-cell', consumed ? 'pi-cell--consumed' : '', isBuffer ? 'pi-cell--buffer' : ''].filter(Boolean).join(' ')
          return <div key={index} className="pi-col">
            <span className={classes}>{value}</span>
            <small>{isBuffer ? 'buffer' : consumed ? 'returned' : index >= step.pulled ? 'not pulled' : ''}</small>
          </div>
        })}
      </div>
      <p className="pi-caption">Buffer: <b>{buffered ? step.buffer : 'NONE (end)'}</b></p>
    </section>
    <section aria-label="Operations">
      <h4>Operations</h4>
      <div className="pi-ops">
        {ops.map((op, index) => (
          <span key={index} className={`pi-op${index === step.opIndex ? ' pi-op--current' : index < step.opIndex ? ' pi-op--past' : ''}`}>{op}</span>
        ))}
      </div>
    </section>
    <section aria-label="Outputs">
      <h4>Outputs so far</h4>
      <div className="pi-outputs">
        {step.output.length === 0 ? <span className="pi-empty">none yet</span>
          : step.output.map((value, index) => <span key={index} className="pi-output">{String(value)}</span>)}
      </div>
    </section>
    <style>{`
      .pi-scene{display:flex;flex-direction:column;gap:12px}
      .pi-scene h4{margin:0 0 6px;font-size:12px}
      .pi-cells,.pi-ops,.pi-outputs{display:flex;gap:6px;flex-wrap:wrap}
      .pi-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:36px}
      .pi-col small{font-size:11px;color:var(--text-muted);min-height:14px}
      .pi-cell{min-width:36px;text-align:center;padding:6px;border:1px solid var(--border);border-radius:6px;font-weight:700;background:var(--surface)}
      .pi-cell--consumed{opacity:.45;text-decoration:line-through}
      .pi-cell--buffer{background:#fde68a;border:2px solid #d97706;color:#0f172a;}
      .pi-caption{margin:6px 0 0;font-size:12px}
      .pi-op{padding:3px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .pi-op--past{opacity:.5}
      .pi-op--current{background:#dbeafe;border-color:#2563eb;font-weight:700;color:#0f172a;}
      .pi-output{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .pi-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
