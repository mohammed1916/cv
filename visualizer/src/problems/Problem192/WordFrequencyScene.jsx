// Unique scene for Problem 192: the shell pipeline shown as columns (split, sorted, counted pairs, printed lines).
// Each column is derived from the frame alone, so seeking backward needs no history.
export default function WordFrequencyScene({ step }) {
  const chips = (list, activeIndex) => list.map((word, index) => <span key={`${index}-${word}`}
    className={`wf-chip${index === activeIndex ? ' wf-chip--active' : ''}`}>{word}</span>)
  return <div className="wf-scene">
    <div className="wf-columns">
      <section aria-label="Words from the split">
        <h4>1 · Words (split)</h4>
        <div className="wf-chips">{step.tokens ? chips(step.tokens, step.phase === 'split' ? step.index : -1) : <span className="wf-empty">not split yet</span>}</div>
      </section>
      <section aria-label="Sorted words">
        <h4>2 · Sorted</h4>
        <div className="wf-chips">{step.sorted ? chips(step.sorted, step.phase === 'count' ? step.index : -1) : <span className="wf-empty">not sorted yet</span>}</div>
      </section>
      <section aria-label="Counted pairs">
        <h4>3 · Pairs (word, count)</h4>
        {step.pairs && step.pairs.length > 0 ? <table className="wf-table">
          <thead><tr><th>word</th><th>count</th></tr></thead>
          <tbody>{step.pairs.map((pair, index) => <tr key={`${index}-${pair.word}`} className={step.phase === 'count' && pair.word === step.word ? 'wf-row--active' : ''}>
            <td>{pair.word}</td><td>{pair.count}</td>
          </tr>)}</tbody>
        </table> : <span className="wf-empty">{step.pairs ? 'no pairs' : 'not counted yet'}</span>}
      </section>
      <section aria-label="Printed lines">
        <h4>4 · Output</h4>
        {step.output && step.output.length > 0
          ? <ol className="wf-output">{step.output.map((line, index) => <li key={`${index}-${line}`} className={step.phase === 'print' && index === step.index ? 'wf-line--new' : ''}>{line}</li>)}</ol>
          : <span className="wf-empty">nothing printed yet</span>}
      </section>
    </div>
    <p className="wf-note">{step.message}</p>
    <style>{`
      .wf-scene{display:flex;flex-direction:column;gap:10px}
      .wf-columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
      .wf-scene h4{margin:0 0 6px;font-size:12px}
      .wf-chips{display:flex;flex-wrap:wrap;gap:4px;min-height:28px}
      .wf-chip{padding:3px 7px;border:1px solid var(--border);border-radius:4px;background:#f3f4f6;color:#111827;font-size:12px}
      .wf-chip--active{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .wf-table{border-collapse:collapse;font-size:12px}
      .wf-table th,.wf-table td{padding:3px 8px;border:1px solid var(--border);text-align:left}
      .wf-row--active td{background:#fde68a;color:#0f172a;}
      .wf-output{margin:0;padding-left:20px;font-size:12px;font-family:monospace}
      .wf-line--new{font-weight:700;color:#15803d}
      .wf-empty{font-size:12px;color:var(--text-muted)}
      .wf-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
