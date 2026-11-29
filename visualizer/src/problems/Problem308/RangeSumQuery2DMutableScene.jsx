import { DPTable } from '../../components/shared'

// Unique scene for Problem 308: the mutable matrix with the queried rectangle highlighted, and
// the two-dimensional tree (row 0 and column 0 are unused) with the cell being read or changed.
export default function RangeSumQuery2DMutableScene({ run, step }) {
  const treeRows = step.tree.slice(1).map(row => row.slice(1))
  const treeActive = step.activeTree ? { row: step.activeTree[0] - 1, column: step.activeTree[1] - 1 } : null
  return <div className="rs2-scene">
    <DPTable title="Current matrix" values={step.values} activeCell={step.activeCell} relatedCells={step.relatedCells} />
    <DPTable title="Two-dimensional tree (1-based cell p = index + 1)" values={treeRows} activeCell={treeActive} relatedCells={[]} />
    <section aria-label="Result">
      <p className="rs2-message">{step.message}</p>
      {step.total !== null && <p className="rs2-total">Running total: <strong>{step.total}</strong></p>}
    </section>
    <section aria-label="Answers so far">
      <h4>Answers so far ({step.results.length} of {run.result.length})</h4>
      <div className="rs2-answers">
        {step.results.length === 0 ? <span className="rs2-empty">none yet</span>
          : step.results.map((value, index) => <span key={index}
            className={index === step.results.length - 1 ? 'rs2-answer rs2-answer--new' : 'rs2-answer'}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .rs2-scene{display:flex;flex-direction:column;gap:12px}
      .rs2-scene h4{margin:0 0 6px;font-size:12px}
      .rs2-message{font-size:12px;margin:0;color:var(--text-muted)}
      .rs2-total{margin:6px 0 0;font-size:13px}
      .rs2-answers{display:flex;gap:4px;flex-wrap:wrap}
      .rs2-answer{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .rs2-answer--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .rs2-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
