// Unique scene for Problem 88: nums1 filled from the back with i, j and k pointers, next to nums2.
// It reads only the frame it is given.
function ArrayRow({ label, values, pointers, written, unusedFrom, tone }) {
  return <div className="msa2-block">
    <div className="msa2-label">{label}</div>
    <div className="msa2-row">
      {values.map((value, index) => {
        const marks = pointers.filter(pointer => pointer.at === index).map(pointer => pointer.name)
        const isWritten = written === index
        const unused = unusedFrom != null && index >= unusedFrom
        return <div key={index} className="msa2-cell-col">
          <div className={`msa2-cell msa2-cell--${tone}${isWritten ? ' msa2-cell--written' : ''}${unused ? ' msa2-cell--slot' : ''}`}>{value}</div>
          <div className="msa2-idx">{index}</div>
          <div className="msa2-marks">{marks.map(name => <span key={name} className={`msa2-mark msa2-mark--${name}`}>{name}</span>)}</div>
        </div>
      })}
    </div>
  </div>
}

export default function MergeSortedArrayScene({ run, step }) {
  const { m, n } = run.input
  const pointers1 = [
    { name: 'i', at: step.i >= 0 ? step.i : null },
    { name: 'k', at: step.k >= 0 ? step.k : null },
  ].filter(pointer => pointer.at != null)
  const pointers2 = [{ name: 'j', at: step.j >= 0 ? step.j : null }].filter(pointer => pointer.at != null)
  return <div className="msa2-scene">
    <ArrayRow label={`nums1 (first ${m} real values, then ${n} free slots)`} values={step.a} pointers={pointers1} written={step.written} unusedFrom={m} tone="1" />
    <ArrayRow label={`nums2 (${n} values)`} values={step.b} pointers={pointers2} written={null} unusedFrom={null} tone="2" />
    <div className="msa2-status">
      <span>i = {step.i}</span><span>j = {step.j}</span><span>k = {step.k}</span>
    </div>
    <p className="msa2-note">Filling from the back means a slot is written only after its old value has been compared or copied.</p>
    <style>{`
      .msa2-scene{display:flex;flex-direction:column;gap:14px;padding:4px}
      .msa2-label{font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px}
      .msa2-row{display:flex;gap:6px;flex-wrap:wrap}
      .msa2-cell-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:36px}
      .msa2-cell{min-width:36px;padding:8px 6px;border-radius:6px;border:2px solid;text-align:center;font-weight:700;font-family:monospace}
      .msa2-cell--1{background:#dbeafe;border-color:#0284c7;color:#0c4a6e}
      .msa2-cell--2{background:#fee2e2;border-color:#dc2626;color:#991b1b}
      .msa2-cell--slot{background:var(--surface2);border-style:dashed;color:var(--text-muted)}
      .msa2-cell--written{background:#fde047!important;border:3px solid #f59e0b!important;color:#111827!important}
      .msa2-idx{font-size:10px;color:var(--text-muted)}
      .msa2-marks{display:flex;gap:2px;min-height:16px}
      .msa2-mark{font-size:11px;font-weight:800;padding:0 4px;border-radius:3px;color:#fff}
      .msa2-mark--i{background:#c65108}
      .msa2-mark--j{background:#1a6df5}
      .msa2-mark--k{background:#2f8628}
      .msa2-status{display:flex;gap:12px;font-family:monospace;font-size:13px;font-weight:700}
      .msa2-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
