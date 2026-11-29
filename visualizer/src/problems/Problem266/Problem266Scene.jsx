// Unique scene for Problem 266: the letter tiles with the current one highlighted, and a
// parity bank showing each letter's count and whether it sits in the odd set.
export default function Problem266Scene({ run, step }) {
  const letters = Object.keys(step.counts).sort()
  const oddSet = new Set(step.odd)
  return <div className="p266-scene">
    <section aria-label="String">
      <h4>String</h4>
      <div className="p266-tiles">{[...run.input].map((char, index) => (
        <span key={index} className={`p266-tile${index === step.index ? ' p266-tile--current' : index < step.index + 1 ? ' p266-tile--seen' : ''}`}>{char}</span>
      ))}{run.input.length === 0 && <span className="p266-empty">empty string</span>}</div>
    </section>
    <section aria-label="Letter parity">
      <h4>Counts so far (odd letters are labelled)</h4>
      <div className="p266-bank">{letters.length === 0 ? <span className="p266-empty">no letters yet</span>
        : letters.map(letter => <span key={letter} className={`p266-chip${oddSet.has(letter) ? ' p266-chip--odd' : ''}`}>{letter}: {step.counts[letter]} {oddSet.has(letter) ? '(odd)' : '(even)'}</span>)}</div>
    </section>
    <section aria-label="Odd set">
      <h4>Odd set size: {step.odd.length} (palindrome allowed when at most 1)</h4>
    </section>
    {step.result !== null && <strong className="p266-result">{step.result ? 'Palindrome permutation: yes' : 'Palindrome permutation: no'}</strong>}
    <style>{`
      .p266-scene{display:flex;flex-direction:column;gap:12px}
      .p266-scene h4{margin:0 0 6px;font-size:12px}
      .p266-tiles,.p266-bank{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .p266-tile{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .p266-tile--seen{background:#f3f4f6;color:#0f172a;}
      .p266-tile--current{background:#fbbf24;border-color:#d97706;font-weight:700;color:#0f172a;}
      .p266-chip{padding:4px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#f0f9ff;font-size:12px;color:#0f172a;}
      .p266-chip--odd{border-color:#f97316;background:#ffedd5;font-weight:700;color:#0f172a;}
      .p266-result{font-size:14px}
      .p266-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
