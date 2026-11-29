// Unique scene for Problem 247: the current layer, the pair being wrapped around each string,
// and the next layer being built. It reads only the frame it is given.
function Chips({ items, tone, empty, highlight }) {
  if (items.length === 0) return <span className="sn2-empty">{empty}</span>
  return items.map((item, index) => <span key={`${index}-${item}`} className={`sn2-chip sn2-chip--${tone}${highlight === item ? ' sn2-chip--hot' : ''}`}>{item}</span>)
}

export default function StrobogrammaticNumberIiScene({ run, step }) {
  const n = run.input
  const pairOf = step.candidate ? [step.candidate[0], step.candidate[step.candidate.length - 1]] : null
  const centreText = n % 2 === 1 && step.k === 0 ? 'Odd length: the centre is one of 0, 1, 8.' : null
  return <div className="sn2-scene">
    <section aria-label="Layer status">
      <h4>Length {n}: layer {step.k} of {step.half}{step.half === 0 ? ' (no pairs, centre only)' : ''}</h4>
      <p className="sn2-note">{centreText ?? (step.k === step.half && step.half > 0 ? 'Outermost pair: a leading 0 is not allowed.' : 'Inner layers allow every pair.')}</p>
    </section>
    <section aria-label="Current layer">
      <h4>Current layer</h4>
      <div className="sn2-row"><Chips items={step.layer} tone="base" empty="empty" /></div>
    </section>
    <section aria-label="Candidate">
      <h4>Candidate pair</h4>
      <div className="sn2-candidate">
        {pairOf ? <>
          <span className="sn2-pair sn2-pair--left">{pairOf[0]}</span>
          <span className="sn2-inner">{step.candidate.slice(1, -1)}</span>
          <span className="sn2-pair sn2-pair--right">{pairOf[1]}</span>
          <span className="sn2-caption">= {step.candidate}{step.skipped ? ' (rejected)' : ''}</span>
        </> : <span className="sn2-empty">no candidate yet</span>}
      </div>
    </section>
    <section aria-label="Next layer">
      <h4>Built so far ({step.next.length})</h4>
      <div className="sn2-row"><Chips items={step.next} tone={step.phase === 'done' ? 'result' : 'next'} empty="nothing yet" highlight={step.candidate} /></div>
    </section>
    <p className="sn2-status" role="status">{step.message}</p>
    <style>{`
      .sn2-scene{display:flex;flex-direction:column;gap:12px}
      .sn2-scene h4{margin:0 0 6px;font-size:12px}
      .sn2-note{margin:0;font-size:12px;color:var(--text-muted)}
      .sn2-row{display:flex;flex-wrap:wrap;gap:4px;min-height:30px}
      .sn2-chip{padding:4px 8px;border-radius:4px;font-size:12px;font-weight:700;border:1px solid var(--border)}
      .sn2-chip--base{background:var(--surface);color:var(--text)}
      .sn2-chip--next{background:#e0f2fe;border-color:#0ea5e9;color:#075985}
      .sn2-chip--result{background:#dcfce7;border-color:#16a34a;color:#166534}
      .sn2-chip--hot{outline:2px solid #111827}
      .sn2-candidate{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-height:34px}
      .sn2-pair{padding:4px 10px;border-radius:6px;font-size:16px;font-weight:700;background:#fef3c7;border:1px solid #f59e0b;color:#0f172a;}
      .sn2-inner{padding:4px 8px;border-radius:6px;font-size:14px;background:var(--surface);border:1px dashed var(--border)}
      .sn2-caption{font-size:12px;font-weight:700}
      .sn2-empty{color:var(--text-muted);font-size:12px}
      .sn2-status{margin:0;font-size:13px;font-weight:700}
    `}</style>
  </div>
}
