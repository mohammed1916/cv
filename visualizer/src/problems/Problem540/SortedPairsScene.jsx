// Unique scene for Problem 540: the sorted array as cells, the live window [lo, hi], the probed pair,
// and the discarded regions. It reads only the frame it is given.

export default function SortedPairsScene({ run, step }) {
  const nums = run.input
  const inWindow = index => index >= step.lo && index <= step.hi
  const pairIndexes = step.mid === null ? [] : [step.mid, step.mid + 1]
  const verdict = step.pairMatched === null ? null : step.pairMatched

  return <div className="sp-scene">
    <section aria-label="Array">
      <h4>Sorted array (pairs are equal neighbours, except one)</h4>
      <div className="sp-cells">
        {nums.map((value, index) => {
          const isMid = index === step.mid
          const inPair = pairIndexes.includes(index)
          const classes = ['sp-cell']
          if (!inWindow(index) && step.answer === null) classes.push('sp-cell--out')
          if (index === step.lo) classes.push('sp-cell--lo')
          if (index === step.hi) classes.push('sp-cell--hi')
          if (isMid) classes.push('sp-cell--mid')
          if (inPair && !isMid) classes.push('sp-cell--pair')
          if (step.answer !== null && index === step.lo) classes.push('sp-cell--answer')
          return <div key={index} className={classes.join(' ')}>
            <span className="sp-index">{index}</span>
            <strong>{value}</strong>
            <span className="sp-tag">{[
              index === step.lo && 'lo',
              index === step.mid && 'mid',
              index === step.hi && 'hi',
            ].filter(Boolean).join(' ')}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Window">
      <h4>Search window</h4>
      <div className="sp-readout">
        <div><span>lo</span><strong>{step.lo}</strong></div>
        <div><span>mid</span><strong>{step.mid ?? '–'}</strong></div>
        <div><span>hi</span><strong>{step.hi}</strong></div>
        <div><span>Pair check</span><strong>{verdict === null ? '–' : verdict ? 'intact' : 'broken'}</strong></div>
      </div>
      {step.answer !== null && <div className="sp-answer">Single element: {step.answer}</div>}
    </section>
    <style>{`
      .sp-scene{display:flex;flex-direction:column;gap:12px}
      .sp-scene h4{margin:0 0 6px;font-size:12px}
      .sp-cells{display:flex;flex-wrap:wrap;gap:4px;max-height:160px;overflow:auto}
      .sp-cell{min-width:46px;padding:6px 6px 4px;border:2px solid var(--text-muted);border-radius:4px;background:var(--border);text-align:center;font-size:12px}
      .sp-cell strong{display:block;font-family:monospace;font-size:14px;color:var(--text)}
      .sp-index{display:block;font-size:9px;color:var(--text-muted)}
      .sp-tag{display:block;min-height:12px;font-size:9px;font-weight:700;color:#0c4a6e;text-transform:uppercase}
      .sp-cell--out{opacity:.35}
      .sp-cell--pair{background:#ddd6fe;border-color:#8b5cf6;color:#0f172a;}
      .sp-cell--lo{border-color:#16a34a;background:#dcfce7;color:#0f172a;}
      .sp-cell--hi{border-color:#d97706;background:#fef3c7;color:#0f172a;}
      .sp-cell--mid{border-color:#0ea5e9;background:#bae6fd;transform:scale(1.12);color:#0f172a;}
      .sp-cell--answer{border-color:#22c55e;background:#86efac;color:#0f172a;}
      .sp-readout{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      .sp-readout div{padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:11px;color:var(--text-muted)}
      .sp-readout strong{display:block;font-family:monospace;font-size:16px;color:var(--text)}
      .sp-answer{margin-top:8px;padding:10px;text-align:center;font-family:monospace;font-size:18px;font-weight:700;color:#178740;border:2px solid #22c55e;border-radius:6px}
    `}</style>
  </div>
}
