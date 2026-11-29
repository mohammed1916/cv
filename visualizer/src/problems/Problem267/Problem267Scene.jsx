// Unique scene for Problem 267: letter counts, the half-count pool that is being spent, the
// left half being built, and the palindromes mirrored so far.
export default function Problem267Scene({ run, step }) {
  const letters = Object.keys(step.counts).sort()
  const oddSet = new Set(step.odd)
  const impossible = step.odd.length > 1
  return <div className="p267-scene">
    <section aria-label="Letter counts">
      <h4>Letter counts (odd counts are marked)</h4>
      <div className="p267-row">{letters.length === 0 ? <span className="p267-empty">empty string</span>
        : letters.map(letter => <span key={letter} className={`p267-chip${oddSet.has(letter) ? ' p267-chip--odd' : ''}`}>{letter}×{step.counts[letter]}{oddSet.has(letter) ? ' odd' : ''}</span>)}</div>
    </section>
    {!impossible && <section aria-label="Half-count pool">
      <h4>Pool for the left half (middle: {step.middle || 'none'})</h4>
      <div className="p267-row">{letters.map(letter => <span key={letter} className={`p267-chip${step.half[letter] === 0 ? ' p267-chip--spent' : ''}`}>{letter}: {step.half[letter]} left</span>)}</div>
    </section>}
    {!impossible && <section aria-label="Left half being built">
      <h4>Left half so far</h4>
      <div className="p267-row">{step.path ? [...step.path].map((char, index) => <span key={index} className={`p267-tile${index === step.path.length - 1 && step.phase === 'choose' ? ' p267-tile--current' : ''}`}>{char}</span>) : <span className="p267-empty">empty</span>}</div>
    </section>}
    <section aria-label="Palindromes found">
      <h4>Palindromes found ({step.result.length}{run.result ? ` of ${run.result.length}` : ''})</h4>
      <div className="p267-row">{step.result.length === 0 ? <span className="p267-empty">none yet</span>
        : step.result.map((word, index) => <span key={word} className={`p267-result${step.phase === 'found' && index === step.result.length - 1 ? ' p267-result--new' : ''}`}>{word}</span>)}</div>
    </section>
    <style>{`
      .p267-scene{display:flex;flex-direction:column;gap:12px}
      .p267-scene h4{margin:0 0 6px;font-size:12px}
      .p267-row{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .p267-chip{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#f0f9ff;font-size:12px;color:#0f172a;}
      .p267-chip--odd{border-color:#f97316;background:#ffedd5;font-weight:700;color:#0f172a;}
      .p267-chip--spent{opacity:.5}
      .p267-tile{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;padding:0 6px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .p267-tile--current{background:#fbbf24;border-color:#d97706;font-weight:700;color:#0f172a;}
      .p267-result{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-family:monospace;font-weight:700}
      .p267-result--new{border:2px solid #22c55e;background:#bbf7d0;color:#0f172a;}
      .p267-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
