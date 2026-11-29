// Unique scene for Problem 382: the list as a chain of nodes, the running count, the last draw and the kept node.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RandomNodeScene({ run, step }) {
  const values = run.input.values
  return <div className="rn-scene">
    <section aria-label="Linked list">
      <h4>Linked list (count = {step.count} of {values.length})</h4>
      <div className="rn-chain">
        {values.map((value, index) => {
          const visiting = step.nodeIndex === index
          const kept = step.resultIndex === index
          const seen = index < step.count
          return <span key={index} className="rn-link">
            <span className={`rn-node${visiting ? ' rn-node--visit' : ''}${kept ? ' rn-node--kept' : ''}${seen ? ' rn-node--seen' : ''}`}>
              <small>{index}</small><strong>{value}</strong>
            </span>
            {index < values.length - 1 && <span className="rn-arrow" aria-hidden="true">→</span>}
          </span>
        })}
      </div>
    </section>
    <section aria-label="Draw">
      <h4>Random draw</h4>
      <p className="rn-draw">{step.draw === null ? 'no draw at this step' : `draw ${step.draw} from 1..${step.count} ${step.chosen ? '(keep this node)' : '(keep current)'}`}</p>
    </section>
    <p className="rn-result">{step.phase === 'done' ? `Returned ${run.result}` : `Current result: ${step.result ?? 'none'}`}</p>
    <style>{`
      .rn-scene{display:flex;flex-direction:column;gap:12px}
      .rn-scene h4{margin:0 0 6px;font-size:12px}
      .rn-chain{display:flex;flex-wrap:wrap;align-items:center;gap:4px}
      .rn-link{display:inline-flex;align-items:center;gap:4px}
      .rn-node{display:inline-flex;flex-direction:column;align-items:center;min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:12px}
      .rn-node small{font-size:10px;color:var(--text-muted)}
      .rn-node--seen{border-color:#ec4899}
      .rn-node--visit{background:#fbcfe8;border:2px solid #db2777;color:#0f172a;}
      .rn-node--kept{background:#fde68a;border:2px solid #f59e0b;color:#0f172a;}
      .rn-arrow{color:var(--text-muted);font-size:12px}
      .rn-draw,.rn-result{margin:0;font-size:12px;font-weight:600}
      .rn-result{color:#be185d}
    `}</style>
  </div>
}
