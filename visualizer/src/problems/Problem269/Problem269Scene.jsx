// Unique scene for Problem 269: the word list with the neighbouring pair being compared, the
// ordering edges found so far, in-degree counts, the queue and the order emitted so far.
export default function Problem269Scene({ run, step }) {
  const cycle = step.phase === 'done' && step.result === ''
  return <div className="p269-scene">
    <section aria-label="Words">
      <h4>Words (neighbouring pair being compared is highlighted)</h4>
      <div className="p269-row">{run.input.length === 0 ? <span className="p269-empty">No words.</span>
        : run.input.map((word, index) => <span key={index} className={`p269-word${step.pairAt !== null && (index === step.pairAt || index === step.pairAt + 1) ? ' p269-word--pair' : ''}`}>{word}</span>)}</div>
    </section>
    <section aria-label="Letters and in-degree">
      <h4>Letters (in-degree = unmet predecessors)</h4>
      <div className="p269-row">{step.letters.length === 0 ? <span className="p269-empty">no letters</span>
        : step.letters.map(letter => <span key={letter} className={`p269-letter${step.current === letter ? ' p269-letter--current' : ''}${step.indegree[letter] === 0 ? ' p269-letter--ready' : ''}`}>{letter} · {step.indegree[letter]}</span>)}</div>
    </section>
    <section aria-label="Ordering edges">
      <h4>Edges found ({step.edges.length})</h4>
      <div className="p269-row">{step.edges.length === 0 ? <span className="p269-empty">none yet</span>
        : step.edges.map(([from, to]) => <span key={`${from}${to}`} className="p269-edge">{from} → {to}</span>)}</div>
    </section>
    <section aria-label="Queue and order">
      <h4>Queue: [{step.queue.join(', ')}] · Order so far: "{step.order}"</h4>
    </section>
    {step.phase === 'done' && <strong className="p269-result">{cycle ? 'No order: a cycle or prefix conflict blocks it.' : `Alien order: ${step.result}`}</strong>}
    <style>{`
      .p269-scene{display:flex;flex-direction:column;gap:12px}
      .p269-scene h4{margin:0 0 6px;font-size:12px}
      .p269-row{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .p269-word{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .p269-word--pair{background:#fbbf24;border-color:#d97706;font-weight:700;color:#0f172a;}
      .p269-letter{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#f0f9ff;font-family:monospace;font-size:12px;color:#0f172a;}
      .p269-letter--ready{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .p269-letter--current{background:#fbbf24;border-color:#d97706;font-weight:700;color:#0f172a;}
      .p269-edge{padding:4px 8px;border:1px solid #f97316;border-radius:4px;background:#ffedd5;font-family:monospace;font-size:12px;color:#0f172a;}
      .p269-result{font-size:14px}
      .p269-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
