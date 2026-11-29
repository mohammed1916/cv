// Unique scene for Problem 38: the previous term split into runs of equal digits, the run being counted,
// and the new term as it is written. Each run is also written out as text ("3 x 1"), not only shaded.
// It reads only the frame it is given, so seeking backward needs no history.
function runsOf(term) {
  const runs = []
  let start = 0
  for (let index = 1; index <= term.length; index++) {
    if (index === term.length || term[index] !== term[start]) {
      runs.push({ start, end: index, digit: term[start], count: index - start })
      start = index
    }
  }
  return runs
}

export default function CountAndSayScene({ run, step }) {
  const source = step.source ?? ''
  const runs = runsOf(source)
  const current = step.i === null || step.i === undefined ? null : step.i
  return <div className="cas-scene">
    <p className="cas-summary">
      Term {step.step} is being built from term {step.step - 1}. Target term: n = {run.input}.
    </p>
    <div className="cas-section">
      <h4>Previous term read in runs</h4>
      <div className="cas-runs" role="list" aria-label="Runs of equal digits">
        {runs.map(item => <span key={item.start} role="listitem"
          className={`cas-run${current === item.start ? ' cas-run--current' : ''}`}>
          <b>{item.digit}</b><small>×{item.count}</small>
        </span>)}
      </div>
      <p className="cas-note">{current === null ? 'Reading starts at the first digit.' : `Current run: digit ${step.digit}, length ${step.count}.`}</p>
    </div>
    <div className="cas-section">
      <h4>New term so far</h4>
      <code className="cas-next" aria-label="New term so far">{step.next ? step.next : '(empty)'}</code>
    </div>
    <style>{`
      .cas-scene{display:flex;flex-direction:column;gap:10px}
      .cas-summary,.cas-note{margin:0;font-size:12px;color:var(--text-muted,#4b5563)}
      .cas-scene h4{margin:0 0 6px;font-size:12px}
      .cas-runs{display:flex;flex-wrap:wrap;gap:4px;padding:8px;border-radius:6px;background:var(--surface,#f9fafb);max-height:180px;overflow:auto}
      .cas-run{display:inline-flex;align-items:baseline;gap:2px;padding:4px 8px;border:1px solid #c4b5fd;border-radius:4px;background:#f5f3ff;color:#4c1d95;font-size:13px}
      .cas-run b{font-weight:800}
      .cas-run small{font-size:11px}
      .cas-run--current{background:#fbbf24;border-color:#b45309;color:#451a03;outline:2px solid #b45309}
      .cas-next{display:block;padding:8px;border-radius:6px;background:#fff;border:1px solid var(--border,#d1d5db);font-size:12px;word-break:break-all;max-height:140px;overflow:auto;color:#0f172a;}
    `}</style>
  </div>
}
