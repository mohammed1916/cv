// Unique scene for Problem 295: the incoming stream, the max-heap of lower values (small), the
// min-heap of upper values (large), and the medians reported so far. It reads only the frame it is given.
export default function FindMedianScene({ run, step }) {
  const stream = run.input
  // Medians are appended before the 'median' frame is taken, so the current insert is the last
  // completed one in that frame and the next one otherwise.
  const current = step.num === null ? -1 : step.medians.length - (step.median === null ? 0 : 1)
  const sizes = `small ${step.small.length} · large ${step.large.length}`

  return <div className="p295-scene">
    <section aria-label="Incoming numbers">
      <h4>Stream (one addNum, then findMedian, per number)</h4>
      <div className="p295-stream">
        {stream.map((value, index) => {
          const state = index < current ? 'done' : index === current ? 'current' : 'waiting'
          return <span key={index} className={`p295-num p295-num--${state}`}>{value}</span>
        })}
      </div>
    </section>

    <div className="p295-heaps">
      <section aria-label="Lower half, max-heap">
        <h4>Lower half: small (max-heap)</h4>
        <div className="p295-heap">
          {step.small.length === 0 ? <span className="p295-empty">empty</span>
            : step.small.map((value, index) => (
              <span key={index} className={`p295-chip${index === 0 ? ' p295-chip--top' : ''}${step.side === 'small' && index === 0 ? ' p295-chip--moved' : ''}`}>
                {value}{index === 0 ? ' top' : ''}
              </span>
            ))}
        </div>
      </section>
      <section aria-label="Upper half, min-heap">
        <h4>Upper half: large (min-heap)</h4>
        <div className="p295-heap">
          {step.large.length === 0 ? <span className="p295-empty">empty</span>
            : step.large.map((value, index) => (
              <span key={index} className={`p295-chip${index === 0 ? ' p295-chip--top' : ''}${step.side === 'large' && index === 0 ? ' p295-chip--moved' : ''}`}>
                {value}{index === 0 ? ' top' : ''}
              </span>
            ))}
        </div>
      </section>
    </div>
    <p className="p295-sizes">{sizes}{step.moved !== null ? ` · moved ${step.moved}` : ''}</p>

    <section aria-label="Medians so far">
      <h4>Median after each number</h4>
      <div className="p295-medians">
        {step.medians.length === 0 ? <span className="p295-empty">none yet</span>
          : step.medians.map((value, index) => (
            <span key={index} className={`p295-median${index === step.medians.length - 1 ? ' p295-median--latest' : ''}`}>{value}</span>
          ))}
      </div>
    </section>

    <style>{`
      .p295-scene{display:flex;flex-direction:column;gap:12px}
      .p295-scene h4{margin:0 0 6px;font-size:12px}
      .p295-stream,.p295-heap,.p295-medians{display:flex;gap:6px;flex-wrap:wrap;min-height:32px;align-items:center}
      .p295-num{padding:4px 8px;border-radius:4px;border:1px solid var(--border,#d1d5db);font-size:12px}
      .p295-num--done{opacity:.55}
      .p295-num--current{border:2px solid #2563eb;background:#dbeafe;font-weight:700;color:#0f172a;}
      .p295-heaps{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .p295-chip{padding:6px 9px;border:1px solid #64748b;border-radius:4px;font-size:12px;background:var(--surface,#fff)}
      .p295-chip--top{border-color:#2563eb;font-weight:700}
      .p295-chip--moved{background:#fde68a;color:#0f172a;}
      .p295-median{padding:5px 9px;border-radius:4px;background:#f0fdf4;border:1px solid #86efac;color:#15803d;font-weight:700;font-size:12px}
      .p295-median--latest{border:2px solid #16a34a}
      .p295-sizes{margin:0;font-size:12px;color:var(--text-muted,#6b7280)}
      .p295-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
