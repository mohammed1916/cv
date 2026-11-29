import SearchWindow from '../../components/shared/SearchWindow';

// Unique scene for Problem 704: the array with the live [left, right] window, the midpoint and the target.
// It reads only the frame it is given, so seeking backward needs no history.
export default function BinarySearchScene({ run, step }) {
  const { nums, target } = run.input
  const size = Math.max(0, step.right - step.left + 1)
  return <div className="bs-scene">
    <div className="bs-legend">
      <span className="bs-chip bs-chip--left">L = left</span>
      <span className="bs-chip bs-chip--mid">M = mid</span>
      <span className="bs-chip bs-chip--right">R = right</span>
    </div>
    <SearchWindow nums={nums} target={target} step={step} />
    <div className="bs-stats">
      <div><span>Candidates</span><strong>{size}</strong></div>
      <div><span>Target</span><strong>{target}</strong></div>
      <div><span>Found index</span><strong>{step.foundIndex >= 0 ? step.foundIndex : '-1'}</strong></div>
    </div>
    <style>{`
      .bs-scene{display:flex;flex-direction:column;gap:12px}
      .bs-legend{display:flex;gap:6px;flex-wrap:wrap}
      .bs-chip{border-radius:999px;padding:2px 8px;font-size:11px;border:1px solid var(--border)}
      .bs-chip--left{background:#dbeafe;color:#0f172a;}
      .bs-chip--mid{background:#fde68a;color:#0f172a;}
      .bs-chip--right{background:#dcfce7;color:#0f172a;}
      .bs-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .bs-stats div{border:1px solid var(--border);border-radius:8px;padding:8px;display:grid;gap:2px;background:var(--surface)}
      .bs-stats span{font-size:11px;color:var(--text-muted)}
      .bs-stats strong{font-family:monospace;font-size:14px}
    `}</style>
  </div>
}
