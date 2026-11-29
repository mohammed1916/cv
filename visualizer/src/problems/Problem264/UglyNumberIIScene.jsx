// Unique scene for Problem 264: the growing ugly sequence, the three pointers with their candidates,
// and the chosen value. It reads only the frame it is given.
const FACTORS = [2, 3, 5]

export default function UglyNumberIIScene({ run, step }) {
  const target = run.input
  const sequence = step.ugly
  const finished = step.phase === 'done'
  return <div className="u2-scene">
    <section aria-label="Sequence">
      <h4>Ugly sequence ({sequence.length} of {target})</h4>
      <div className="u2-sequence">
        {sequence.map((value, index) => {
          const last = index === sequence.length - 1
          const target = finished && last
          return <span key={index} className={`u2-value${last ? ' u2-value--last' : ''}${target ? ' u2-value--answer' : ''}`}>{value}</span>
        })}
      </div>
    </section>
    {!finished && <section aria-label="Pointers and candidates">
      <h4>Pointers and candidates</h4>
      <table className="u2-table">
        <thead><tr><th>factor</th><th>pointer</th><th>candidate</th><th></th></tr></thead>
        <tbody>
          {FACTORS.map((factor, k) => {
            const candidate = step.candidates ? step.candidates[k] : null
            const picked = step.chosen != null && candidate === step.chosen
            return <tr key={factor} className={picked ? 'u2-row--picked' : ''}>
              <td>×{factor}</td>
              <td>{step.pointers[k]}</td>
              <td>{candidate ?? '—'}</td>
              <td>{picked ? 'chosen' : ''}</td>
            </tr>
          })}
        </tbody>
      </table>
    </section>}
    <p className="u2-note">{step.message}</p>
    {finished && <p className="u2-answer">Answer: {step.output}</p>}
    <style>{`
      .u2-scene{display:flex;flex-direction:column;gap:12px}
      .u2-scene h4{margin:0 0 6px;font-size:12px}
      .u2-sequence{display:flex;gap:4px;flex-wrap:wrap;font-family:monospace;font-size:12px;max-height:160px;overflow:auto}
      .u2-value{padding:3px 6px;border:1px solid var(--border);border-radius:4px}
      .u2-value--last{background:#dbeafe;border-color:#0ea5e9;font-weight:700;color:#0f172a;}
      .u2-value--answer{background:#bbf7d0;border-color:#22c55e;font-weight:700;color:#0f172a;}
      .u2-table{border-collapse:collapse;font-size:12px}
      .u2-table th,.u2-table td{border:1px solid var(--border);padding:3px 8px;text-align:right}
      .u2-row--picked{background:#fef3c7;font-weight:700;color:#0f172a;}
      .u2-note{margin:0;font-size:12px}
      .u2-answer{margin:0;font-weight:700;color:#15803d}
    `}</style>
  </div>
}
