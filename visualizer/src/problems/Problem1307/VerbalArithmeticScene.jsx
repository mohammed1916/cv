// Unique scene for Problem 1307: one tile per letter showing its weight and assigned digit, with the active letter marked.
// It reads only the frame it is given. The puzzle is limited to five distinct letters for the visual (the solver is not).
export default function VerbalArithmeticScene({ run, step }) {
  const { words, result } = run.input
  const snap = step.snapshot
  const active = snap.index < snap.letters.length ? snap.letters[snap.index] : null
  const leading = new Set(snap.leading)
  return <div className="va-scene">
    <p className="va-equation" aria-label="Puzzle">
      {words.join(' + ')} = {result}
    </p>
    <ul className="va-tiles" aria-label="Letters and digits">
      {snap.letters.map(letter => {
        const digit = snap.digit[letter]
        const assigned = digit !== undefined
        const cls = ['va-tile', assigned ? 'va-tile--set' : '', letter === active ? 'va-tile--active' : ''].join(' ').trim()
        return <li key={letter} className={cls}>
          <strong>{letter}</strong>
          <span className="va-weight">weight {snap.weight[letter]}</span>
          <span className="va-digit">{assigned ? `= ${digit}` : 'unassigned'}</span>
          {leading.has(letter) && <span className="va-note">cannot be 0</span>}
        </li>
      })}
    </ul>
    <p className="va-sum">
      {snap.sum === null
        ? `Used digits: ${Object.values(snap.digit).join(', ') || 'none'}`
        : `Weighted sum = ${snap.sum} (zero means the digits work)`}
    </p>
    <style>{`
      .va-scene{display:flex;flex-direction:column;gap:10px}
      .va-equation{margin:0;font-size:18px;font-weight:700;letter-spacing:.04em}
      .va-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;list-style:none;padding:0;margin:0}
      .va-tile{display:flex;flex-direction:column;gap:2px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-size:12px}
      .va-tile strong{font-size:16px}
      .va-tile--set{background:#dcfce7;color:#0f172a;}
      .va-tile--active{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .va-digit{font-weight:700}
      .va-weight{color:var(--text-muted)}
      .va-note{color:#b45309;font-size:11px}
      .va-sum{margin:0;font-size:12px}
    `}</style>
  </div>
}
