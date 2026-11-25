// Unique scene for Problem 159: the string as cells, the sliding window, the letter counts and the best window.
// It reads only the frame it is given, so seeking backward needs no history.
export default function LongestSubstringScene({ run, step }) {
  const cells = [...run.input]
  const inWindow = i => step.right >= 0 && i >= step.left && i <= step.right
  const inBest = i => step.bestEnd >= 0 && i >= step.bestStart && i <= step.bestEnd
  const chips = Object.entries(step.counts)
  return <div className="lsd-scene">
    <section aria-label="String">
      <h4>String (window in blue, best window in green)</h4>
      {cells.length === 0 ? <span className="lsd-empty">The string is empty, so the answer is 0.</span> : <div className="lsd-cells">
        {cells.map((ch, i) => {
          const cls = ['lsd-cell',
            inWindow(i) ? 'lsd-cell--window' : '',
            inBest(i) ? 'lsd-cell--best' : '',
            step.right === i && step.ch === ch ? 'lsd-cell--current' : '',
          ].join(' ')
          return <span key={i} className={cls} title={`index ${i}`}>{ch}</span>
        })}
      </div>}
      <p className="lsd-note">Window [{step.left}, {step.right}] holds "{step.window}". Best so far: {step.best}.</p>
    </section>
    <section aria-label="Window letter counts">
      <h4>Window counts ({step.distinct} distinct, limit 2)</h4>
      <div className="lsd-chips">
        {chips.length === 0 ? <span className="lsd-empty">no letters in the window</span>
          : chips.map(([letter, count]) => <span key={letter} className={`lsd-chip${step.distinct > 2 ? ' lsd-chip--over' : ''}${step.out === letter ? ' lsd-chip--out' : ''}`}>{letter} × {count}</span>)}
      </div>
      {step.phase === 'shrink' && <p className="lsd-note">Dropped "{step.out}" from the left edge; the window is still too wide until only two letters remain.</p>}
    </section>
    <style>{`
      .lsd-scene{display:flex;flex-direction:column;gap:12px}
      .lsd-scene h4{margin:0 0 6px;font-size:12px}
      .lsd-cells,.lsd-chips{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:34px}
      .lsd-cell{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:28px;padding:0 3px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px;color:#6b7280}
      .lsd-cell--window{border:2px solid #0ea5e9;background:#e0f2fe;color:#0c4a6e;font-weight:700}
      .lsd-cell--best{background:#bbf7d0;border-color:#16a34a;color:#14532d;font-weight:700}
      .lsd-cell--current{outline:2px solid #f59e0b;outline-offset:1px}
      .lsd-chip{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#e0f2fe;color:#0c4a6e;font-size:12px;font-weight:700}
      .lsd-chip--over{border-color:#dc2626;background:#fee2e2;color:#991b1b}
      .lsd-chip--out{text-decoration:line-through}
      .lsd-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .lsd-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
