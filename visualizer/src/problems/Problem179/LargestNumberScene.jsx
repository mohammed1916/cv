// Unique scene for Problem 179: the array of text forms during insertion, with the key,
// the pair being compared (a+b against b+a) and the sorted prefix. Reads only the frame it is given.
export default function LargestNumberScene({ step }) {
  const { strs, i, j, key, pair } = step
  const sortedEnd = i == null ? strs.length : i
  return <div className="ln-scene">
    <section aria-label="Current order">
      <h4>Current order (text forms)</h4>
      <div className="ln-row">
        {strs.map((text, index) => {
          const isKey = key != null && index === (step.phase === 'insert' ? j : i)
          const isNeighbour = j != null && index === j && step.phase !== 'insert' && step.phase !== 'join' && step.phase !== 'done'
          const cls = ['ln-cell', index < sortedEnd ? 'ln-cell--sorted' : '', isKey ? 'ln-cell--key' : '', isNeighbour ? 'ln-cell--neighbour' : ''].join(' ')
          return <span key={index} className={cls}><small>{index}</small>{text}</span>
        })}
      </div>
    </section>
    <section aria-label="Comparison">
      <h4>Comparison</h4>
      {pair
        ? <p className="ln-pair">key+neighbour <b>{pair[0]}</b> {pair[0] > pair[1] ? '>' : '≤'} neighbour+key <b>{pair[1]}</b></p>
        : <p className="ln-empty">{step.phase === 'join' || step.phase === 'done' ? 'Joining the ordered text.' : 'No comparison in this step.'}</p>}
      <p className="ln-note">Shaded cells: the sorted prefix (grey-blue), the key (amber), and the neighbour being compared (rose). Labels show positions.</p>
    </section>
    <style>{`
      .ln-scene{display:flex;flex-direction:column;gap:12px}
      .ln-scene h4{margin:0 0 6px;font-size:12px}
      .ln-row{display:flex;gap:6px;flex-wrap:wrap;min-height:40px;padding:6px;border-radius:4px;background:var(--surface)}
      .ln-cell{display:flex;flex-direction:column;align-items:center;padding:6px 10px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
      .ln-cell small{font-size:10px;color:var(--text-muted)}
      .ln-cell--sorted{background:#e0e7ff;color:#0f172a;}
      .ln-cell--key{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .ln-cell--neighbour{background:#fecdd3;border-color:#be123c;color:#0f172a;}
      .ln-pair{font-size:13px;margin:0}
      .ln-note,.ln-empty{font-size:12px;color:var(--text-muted);margin:4px 0 0}
    `}</style>
  </div>
}
