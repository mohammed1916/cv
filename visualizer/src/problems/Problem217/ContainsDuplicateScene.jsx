// Unique scene for Problem 217: the number row with the current index, and the hash set
// drawn as chips that grow as numbers are added. Reads only the frame it receives.
export default function ContainsDuplicateScene({ run, step }) {
  return <div className="cd217-scene">
    <section aria-label="Numbers">
      <h4>Numbers scanned left to right</h4>
      <div className="cd217-row">
        {run.input.map((value, index) => {
          const classes = ['cd217-num']
          if (index === step.i) classes.push(step.found ? 'cd217-num--dup' : 'cd217-num--current')
          if (step.i >= 0 && index < step.i) classes.push('cd217-num--seen')
          return <div key={index} className={classes.join(' ')}><span>{value}</span><small>{index}</small></div>
        })}
      </div>
    </section>
    <section aria-label="Seen set">
      <h4>Set of values seen so far ({step.seen.length})</h4>
      <div className="cd217-set">
        {step.seen.length === 0 ? <span className="cd217-empty">empty</span>
          : step.seen.map(value => <span key={value} className="cd217-chip">{value}</span>)}
      </div>
    </section>
    <section aria-label="Answer">
      <div className={`cd217-answer${step.phase === 'done' ? ' cd217-answer--done' : ''}`}>
        {step.phase === 'done' ? `Answer: ${step.result ? 'true (duplicate)' : 'false (all distinct)'}`
          : step.found ? `Duplicate: ${step.value} is already in the set`
          : 'Answer pending'}
      </div>
    </section>
    <style>{`
      .cd217-scene{display:flex;flex-direction:column;gap:12px}
      .cd217-scene h4{margin:0 0 6px;font-size:12px}
      .cd217-row{display:flex;flex-wrap:wrap;gap:6px}
      .cd217-num{min-width:40px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-size:13px;font-weight:700}
      .cd217-num small{display:block;font-size:10px;font-weight:400;color:var(--text-muted)}
      .cd217-num--seen{opacity:.5}
      .cd217-num--current{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .cd217-num--dup{background:#fecaca;border-color:#dc2626;color:#0f172a;}
      .cd217-set{display:flex;flex-wrap:wrap;gap:6px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .cd217-chip{padding:4px 9px;border:1px solid #0ea5e9;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-weight:700;font-size:13px}
      .cd217-empty{color:var(--text-muted);font-size:12px}
      .cd217-answer{padding:8px 10px;border-radius:4px;background:var(--surface);font-size:13px;font-weight:600}
      .cd217-answer--done{background:#dbeafe;color:#0f172a;}
    `}</style>
  </div>
}
