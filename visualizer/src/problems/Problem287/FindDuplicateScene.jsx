// Unique scene for Problem 287: the array as a chain of index-to-value jumps, with the slow and fast pointers.
// It reads only the frame it is given, so seeking backward needs no history.
export default function FindDuplicateScene({ run, step }) {
  const inPhaseTwo = ['reset', 'walk', 'done'].includes(step.phase)
  const nums = step.nums
  return <div className="fd-scene">
    <p className="fd-phase" role="status">
      {step.phase === 'done' ? `Duplicate: ${step.result}` : inPhaseTwo ? 'Phase 2: walk both pointers from the start to the entrance' : 'Phase 1: find a meeting point inside the cycle'}
    </p>
    <div className="fd-table" role="img" aria-label="Array with slow and fast pointers">
      <div className="fd-row"><span className="fd-head">index</span>{nums.map((_, i) => <span key={i} className="fd-idx">{i}</span>)}</div>
      <div className="fd-row"><span className="fd-head">value</span>{nums.map((value, i) => {
        const slow = step.slow === i
        const fast = step.fast === i
        const className = ['fd-cell', slow && fast ? 'fd-cell--both' : slow ? 'fd-cell--slow' : fast ? 'fd-cell--fast' : ''].filter(Boolean).join(' ')
        return <span key={i} className={className}>{value}</span>
      })}</div>
      <div className="fd-row"><span className="fd-head">pointer</span>{nums.map((_, i) => {
        const slow = step.slow === i
        const fast = step.fast === i
        return <span key={i} className="fd-ptr">{slow && fast ? 'S=F' : slow ? 'S' : fast ? 'F' : ''}</span>
      })}</div>
    </div>
    <dl className="fd-metrics">
      <div><dt>slow</dt><dd>{step.slow}</dd></div>
      <div><dt>fast</dt><dd>{step.fast}</dd></div>
      <div><dt>cycle met</dt><dd>{step.cycleFound ? 'yes' : 'no'}</dd></div>
    </dl>
    <p className="fd-status">{step.message}</p>
    <style>{`
      .fd-scene{display:flex;flex-direction:column;gap:10px}
      .fd-phase{margin:0;font-weight:700;font-size:13px}
      .fd-table{overflow-x:auto;display:flex;flex-direction:column;gap:4px}
      .fd-row{display:flex;gap:4px;align-items:center}
      .fd-head{width:56px;font-size:11px;color:var(--text-muted);flex:none}
      .fd-idx,.fd-ptr{width:40px;text-align:center;font-size:11px;color:var(--text-muted);flex:none}
      .fd-ptr{font-weight:700;color:#0f172a}
      .fd-cell{width:40px;height:36px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;font-weight:700;background:var(--surface);flex:none}
      .fd-cell--slow{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}
      .fd-cell--fast{background:#ffedd5;border-color:#ea580c;color:#7c2d12}
      .fd-cell--both{background:#dcfce7;border:2px solid #16a34a;color:#14532d}
      .fd-metrics{display:flex;gap:12px;margin:0;font-size:12px;flex-wrap:wrap}
      .fd-metrics div{display:flex;gap:4px}
      .fd-metrics dt{color:var(--text-muted)}
      .fd-metrics dd{margin:0;font-weight:700}
      .fd-status{margin:0;font-size:13px}
    `}</style>
  </div>
}
