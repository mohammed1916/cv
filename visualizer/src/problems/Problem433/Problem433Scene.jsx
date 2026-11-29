// Unique scene for Problem 433: gene strips with the changed position, the bank with each
// gene's status (queued, visited, unseen), and the BFS queue. It reads only the frame it is given.
function GeneStrip({ gene, changedIndex = -1, tone = '' }) {
  return <span className={`gm-strip ${tone}`}>
    {[...gene].map((letter, index) => <b key={index} className={index === changedIndex ? 'gm-base--changed' : ''}>{letter}</b>)}
  </span>
}

export default function GeneMutationScene({ run, step }) {
  const { start, end, bank } = run.input
  const queued = new Set(step.queue.map(entry => entry.gene))
  const visited = new Set(step.visited)
  const candidate = step.candidate
  const statusOf = gene => (queued.has(gene) ? 'queued' : visited.has(gene) ? 'visited' : 'unseen')
  return <div className="gm-scene">
    <section aria-label="Start and end genes">
      <h4>Start and end</h4>
      <div className="gm-row"><span>start</span><GeneStrip gene={start} tone="gm-strip--start" /></div>
      <div className="gm-row"><span>end</span><GeneStrip gene={end} tone="gm-strip--end" /></div>
    </section>
    <section aria-label="Current gene and candidate">
      <h4>Current gene and candidate</h4>
      {step.current ? <div className="gm-row"><span>current</span><GeneStrip gene={step.current} changedIndex={candidate?.index ?? -1} /></div>
        : <span className="gm-empty">not expanded yet</span>}
      {candidate && <div className="gm-row"><span>candidate</span><GeneStrip gene={candidate.gene} changedIndex={candidate.index} tone="gm-strip--candidate" />
        <em className={`gm-outcome gm-outcome--${candidate.outcome ?? 'pending'}`}>{candidate.outcome ?? 'checking'}</em></div>}
    </section>
    <section aria-label="Bank status">
      <h4>Bank ({bank.length} genes)</h4>
      <div className="gm-bank">
        {bank.length === 0 ? <span className="gm-empty">empty bank</span>
          : [...new Set(bank)].map(gene => <span key={gene} className={`gm-chip gm-chip--${statusOf(gene)}`}>{gene} · {statusOf(gene)}</span>)}
      </div>
    </section>
    <section aria-label="Queue">
      <h4>Queue (gene, steps)</h4>
      <div className="gm-queue">
        {step.queue.length === 0 ? <span className="gm-empty">empty</span>
          : step.queue.map((entry, index) => <span key={`${entry.gene}-${index}`} className="gm-chip gm-chip--queued">{entry.gene}, {entry.steps}</span>)}
      </div>
      {step.result !== undefined && <p className="gm-answer">Answer: {step.result}</p>}
    </section>
    <style>{`
      .gm-scene{display:flex;flex-direction:column;gap:12px}
      .gm-scene h4{margin:0 0 6px;font-size:12px}
      .gm-row{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:12px}
      .gm-row>span:first-child{min-width:70px;color:var(--text-muted)}
      .gm-strip{display:inline-flex;gap:2px;padding:4px;border-radius:6px;background:var(--surface2);border:1px solid var(--border)}
      .gm-strip b{font-family:monospace;padding:1px 5px;border-radius:3px;background:#fff;color:#111827}
      .gm-strip--start{border-color:#0ea5e9}
      .gm-strip--end{border-color:#16a34a}
      .gm-strip--candidate{border-color:#f59e0b}
      .gm-base--changed{background:#fbbf24!important;font-weight:700;color:#0f172a;}
      .gm-bank,.gm-queue{display:flex;flex-wrap:wrap;gap:4px;min-height:26px}
      .gm-chip{padding:3px 7px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:11px}
      .gm-chip--queued{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .gm-chip--visited{background:#e5e7eb;color:#0f172a;}
      .gm-chip--unseen{background:#fff;color:#0f172a;}
      .gm-outcome{font-style:normal;font-size:11px;padding:2px 6px;border-radius:4px;background:#f3f4f6;color:#0f172a;}
      .gm-outcome--enqueued{background:#dcfce7;color:#166534}
      .gm-outcome--found{background:#86efac;color:#14532d;font-weight:700}
      .gm-outcome--visited,.gm-outcome--not-in-bank{background:var(--tint-red-alert-bg);color:var(--tint-red-alert-ink)}
      .gm-answer{margin:6px 0 0;font-size:12px;font-weight:700;color:#15803d}
      .gm-empty{color:var(--text-muted);font-size:12px}
      .gm-scene{min-width:0;max-width:100%}
      .gm-row{flex-wrap:wrap;min-width:0}
      .gm-strip{max-width:100%;overflow-x:auto}
      .gm-chip{max-width:100%;overflow-wrap:anywhere}
      @media (max-width:420px){
        .gm-scene{gap:10px}
        .gm-row{gap:4px 8px}
        .gm-row>span:first-child{min-width:0;width:100%}
        .gm-strip b{padding:1px 3px;font-size:12px}
        .gm-bank,.gm-queue{gap:3px}
        .gm-chip{padding:2px 5px;font-size:10px}
      }
    `}</style>
  </div>
}
