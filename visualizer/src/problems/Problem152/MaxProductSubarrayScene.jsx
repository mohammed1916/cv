// Unique scene for Problem 152: the array with the current index, the running
// maximum and minimum, the candidate products, and the best answer so far.
// It reads only the step it is given.
export default function MaxProductSubarrayScene({ run, step }) {
  const nums = run.input
  const candidates = step.candidates ?? []
  return <div className="mps-scene">
    <section aria-label="Array">
      <h4>Array</h4>
      <div className="mps-row">
        {nums.map((value, index) => {
          const role = value < 0 ? 'negative' : value === 0 ? 'zero' : ''
          const current = step.index === index
          return <div key={index} className={`mps-cell${current ? ' mps-cell--current' : ''}${role ? ` mps-cell--${role}` : ''}`}>
            <strong>{value}</strong>
            <span>{index}</span>
          </div>
        })}
      </div>
    </section>
    {candidates.length > 0 && <section aria-label="Candidates">
      <h4>Candidates: num, curMax × num, curMin × num</h4>
      <div className="mps-row">
        {candidates.map((value, index) => {
          const tag = value === step.curMax && step.phase !== 'candidates' ? 'max' : value === step.curMin && step.phase !== 'candidates' ? 'min' : ''
          return <span key={index} className={`mps-candidate${tag ? ` mps-candidate--${tag}` : ''}`}>
            {value}{tag ? ` (${tag})` : ''}
          </span>
        })}
      </div>
    </section>}
    <section aria-label="Running values" className="mps-trio">
      <div className="mps-box mps-box--max"><span>curMax</span><strong>{step.curMax}</strong></div>
      <div className="mps-box mps-box--min"><span>curMin</span><strong>{step.curMin}</strong></div>
      <div className="mps-box mps-box--best"><span>best</span><strong>{step.best}</strong></div>
    </section>
    {step.phase === 'done' && <div className="mps-done">Maximum product = {step.best}</div>}
    <style>{`
      .mps-scene{display:flex;flex-direction:column;gap:12px}
      .mps-scene h4{margin:0 0 6px;font-size:12px}
      .mps-row{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-end}
      .mps-cell{display:flex;flex-direction:column;align-items:center;min-width:38px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .mps-cell span{font-size:11px;color:var(--text-muted)}
      .mps-cell--negative{background:#fee2e2;color:#0f172a;}
      .mps-cell--zero{background:#f3f4f6;color:#0f172a;}
      .mps-cell--current{border:2px solid #f97316;transform:translateY(-6px)}
      .mps-candidate{padding:4px 8px;border-radius:4px;border:1px solid #fcd34d;background:#fef3c7;color:#92400e;font-weight:700;font-size:12px}
      .mps-candidate--max{background:#dcfce7;border-color:#86efac;color:#15803d}
      .mps-candidate--min{background:#fee2e2;border-color:#fecaca;color:#991b1b}
      .mps-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .mps-box{display:flex;flex-direction:column;padding:8px;border-radius:6px;border:1px solid var(--border)}
      .mps-box span{font-size:11px}
      .mps-box strong{font-size:16px}
      .mps-box--max{background:#dcfce7;color:#15803d}
      .mps-box--min{background:#fee2e2;color:#991b1b}
      .mps-box--best{background:#dbeafe;color:#1e40af}
      .mps-done{padding:10px;border-radius:6px;border:2px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:600;text-align:center}
    `}</style>
  </div>
}
