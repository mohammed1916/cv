// Three views: the org order being matched, the available nodes (one choice is needed at each step), and the constraint edges.
export default function SequenceReconstructionScene({ run, step }) {
  const nodes = Object.keys(step.indegree).map(Number).sort((a, b) => a - b)
  const ambiguous = step.queue.length > 1
  return <div className="sr-scene">
    <section aria-label="Org order">
      <h4>org: position {Math.min(step.pos, step.org.length)} of {step.org.length} matched</h4>
      <div className="sr-row">
        {step.org.map((v, index) => <span key={index} className={`sr-cell${index < step.pos ? ' sr-cell--matched' : index === step.pos && step.phase !== 'done' ? ' sr-cell--next' : ''}`}>{v}</span>)}
      </div>
    </section>
    <section aria-label="Available nodes">
      <h4>Available now {ambiguous ? '(more than one: not unique)' : '(exactly one choice)'}</h4>
      <div className="sr-row">
        {step.queue.length === 0 ? <span className="sr-empty">none</span>
          : step.queue.map(v => <span key={v} className={`sr-avail${ambiguous ? ' sr-avail--many' : ''}`}>{v}</span>)}
      </div>
    </section>
    <section aria-label="Constraints">
      <h4>Constraints and remaining predecessors</h4>
      <div className="sr-edges">
        {step.edges.length === 0 ? <span className="sr-empty">no constraints yet</span>
          : step.edges.map(([a, b], index) => <span key={`${a}-${b}-${index}`} className="sr-edge">{a} before {b}</span>)}
      </div>
      <div className="sr-row">
        {nodes.map(v => <span key={v} className="sr-indeg">{v}: {step.indegree[v]} pred.</span>)}
      </div>
    </section>
    <p className="sr-verdict">{step.verdict === null ? 'Checking...' : step.verdict ? 'Verdict: org is the only reconstruction.' : 'Verdict: not the only reconstruction.'}</p>
    <style>{`
      .sr-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .sr-scene h4{margin:0 0 6px;font-size:12px}
      .sr-row,.sr-edges{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .sr-cell,.sr-avail{min-width:28px;text-align:center;padding:4px 8px;border:2px solid var(--border);border-radius:5px;font-weight:700}
      .sr-cell--matched{background:#ecfdf5;border-color:#10b981;color:#0f172a;}
      .sr-cell--next{border-color:#f59e0b;border-style:dashed}
      .sr-avail{background:#dbeafe;border-color:#60a5fa;color:#0f172a;}
      .sr-avail--many{background:#fee2e2;border-color:#dc2626;color:#0f172a;}
      .sr-edge{padding:2px 8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border)}
      .sr-indeg{padding:2px 6px;color:var(--text-muted)}
      .sr-empty{color:var(--text-muted)}
      .sr-verdict{margin:0;font-weight:700}
    `}</style>
  </div>
}
