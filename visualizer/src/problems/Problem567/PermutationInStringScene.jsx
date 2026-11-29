// Unique scene for Problem 567: s2 with the sliding window highlighted, the letter entering and leaving,
// and the need and have count tables side by side. It reads only the frame it is given.
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'

export default function PermutationInStringScene({ run, step }) {
  const { s1, s2 } = run.input
  const [lo, hi] = step.window ?? [-1, -1]
  const letters = [...new Set([...LETTERS.split('').filter(l => s1.includes(l) || s2.includes(l))])]
  return <div className="perm-scene">
    <section aria-label="String s2 with window">
      <h4>s2 with window of length {s1.length}</h4>
      <div className="perm-cells">
        {[...s2].map((letter, index) => {
          const inWindow = index >= lo && index < hi
          const className = ['perm-cell',
            inWindow ? 'perm-cell--window' : '',
            index === step.enter ? 'perm-cell--enter' : '',
            index === step.leave ? 'perm-cell--leave' : '',
            step.found && step.matchStart !== null && index >= step.matchStart && index < step.matchStart + s1.length ? 'perm-cell--match' : ''].join(' ')
          return <div key={index} className={className}><small>{index}</small><strong>{letter}</strong></div>
        })}
      </div>
      <p className="perm-note">
        {step.phase === 'expand' && `Window temporarily holds ${s1.length + 1} letters while '${s2[step.enter]}' is added.`}
        {step.phase === 'shrink' && `'${s2[step.leave]}' leaves the window, so its length is back to ${s1.length}.`}
        {step.phase === 'reject' && `s1 is longer than s2, so no permutation fits.`}
        {step.phase === 'match' && `Match: the window contains a permutation of s1.`}
      </p>
    </section>
    <section aria-label="Letter counts">
      <table className="perm-counts">
        <thead><tr><th>letter</th>{letters.map(l => <th key={l}>{l}</th>)}</tr></thead>
        <tbody>
          <tr><th>need (s1)</th>{letters.map(l => <td key={l}>{step.need[l] ?? 0}</td>)}</tr>
          <tr><th>have (window)</th>{letters.map(l => {
            const mismatch = (step.have[l] ?? 0) !== (step.need[l] ?? 0)
            return <td key={l} className={mismatch ? 'perm-diff' : 'perm-same'}>{step.have[l] ?? 0}</td>
          })}</tr>
        </tbody>
      </table>
      <p className="perm-status">{step.found ? 'have = need: true' : step.phase === 'done' ? 'no window matched: false' : 'have and need are compared after each slide'}</p>
    </section>
    <style>{`
      .perm-scene{display:flex;flex-direction:column;gap:12px;padding:8px}
      .perm-scene h4{margin:0 0 6px;font-size:12px}
      .perm-cells{display:flex;gap:4px;flex-wrap:wrap}
      .perm-cell{min-width:34px;text-align:center;padding:4px 6px;border:1px solid var(--border,#d1d5db);border-radius:6px;background:var(--surface2,#fff)}
      .perm-cell small{display:block;font-size:10px;color:var(--text-muted,#6b7280)}
      .perm-cell strong{font-size:16px}
      .perm-cell--window{background:#dbeafe;border-color:#3b82f6;color:#0f172a;}
      .perm-cell--enter{border:2px solid #16a34a;background:#dcfce7;color:#0f172a;}
      .perm-cell--leave{border:2px dashed #dc2626;background:#fee2e2;color:#0f172a;}
      .perm-cell--match{background:#86efac;border-color:#15803d;color:#0f172a;}
      .perm-note,.perm-status{margin:6px 0 0;font-size:12px}
      .perm-counts{border-collapse:collapse;font-size:12px}
      .perm-counts th,.perm-counts td{border:1px solid var(--border,#d1d5db);padding:3px 6px;text-align:center;min-width:24px}
      .perm-diff{background:#fef3c7;font-weight:700;color:#0f172a;}
      .perm-same{background:#dcfce7;color:#0f172a;}
    `}</style>
  </div>
}
