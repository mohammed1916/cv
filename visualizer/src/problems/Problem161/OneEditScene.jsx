// Unique scene for Problem 161: both strings side by side, the scanned prefix, the first mismatch and the tails.
// It reads only the frame it is given, so seeking backward needs no history.
function Row({ label, text, cellClass }) {
  return <div className="oed-row">
    <span className="oed-label">{label}</span>
    {text.length === 0 ? <span className="oed-empty">empty string</span> : [...text].map((ch, i) => (
      <span key={i} className={`oed-cell ${cellClass(i)}`} title={`index ${i}`}>{ch}</span>
    ))}
  </div>
}

export default function OneEditScene({ step }) {
  const { s, t, i, mismatch } = step
  const scanned = i ?? 0
  const longer = Math.max(s.length, t.length)
  const sClass = index => {
    if (mismatch !== null && index === mismatch) return 'oed-cell--mismatch'
    if (index < scanned) return 'oed-cell--match'
    if (mismatch !== null && index > mismatch) return 'oed-cell--tail'
    return ''
  }
  const tClass = index => {
    if (mismatch !== null && index === mismatch) return 'oed-cell--mismatch'
    if (index < scanned) return 'oed-cell--match'
    if (mismatch !== null && index > mismatch) return 'oed-cell--tail'
    return ''
  }
  return <div className="oed-scene">
    <section aria-label="Strings">
      <h4>Strings (green: matched prefix, red: first difference, amber: tail to compare)</h4>
      <div className="oed-grid" style={{ '--oed-cols': Math.max(1, longer) }}>
        <Row label="s" text={s} cellClass={sClass} />
        <Row label="t" text={t} cellClass={tClass} />
      </div>
      <p className="oed-note">
        {step.swapped ? 'The strings were swapped so s is the shorter one. ' : ''}
        Lengths: s = {s.length}, t = {t.length}. Scanned prefix: {scanned} character{scanned === 1 ? '' : 's'}.
      </p>
    </section>
    <section aria-label="Edit needed">
      <h4>What the one edit must be</h4>
      <p className="oed-note">
        {step.phase === 'start' || step.phase === 'length' ? 'Not decided yet.'
          : step.mismatch === null ? 'No mismatch was needed: the scanned prefix covers the shorter string.'
          : s.length === t.length ? `Replace t's character at index ${step.mismatch} with s's character, then compare what follows.`
          : `Insert one character into s at index ${step.mismatch} (equivalently, delete it from t), then compare what follows.`}
      </p>
      {step.result !== undefined && step.result !== null && <p className="oed-result">Answer: {String(step.result)}</p>}
    </section>
    <style>{`
      .oed-scene{display:flex;flex-direction:column;gap:12px}
      .oed-scene h4{margin:0 0 6px;font-size:12px}
      .oed-grid{display:flex;flex-direction:column;gap:6px}
      .oed-row{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:32px}
      .oed-label{width:20px;font-weight:700;font-size:12px}
      .oed-cell{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:28px;padding:0 4px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
      .oed-cell--match{background:#dcfce7;border-color:#22c55e;color:#166534}
      .oed-cell--mismatch{background:#fee2e2;border:2px solid #dc2626;color:#991b1b;font-weight:700}
      .oed-cell--tail{background:#fef3c7;border-color:#d97706;color:#92400e}
      .oed-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .oed-result{margin:8px 0 0;font-weight:700;font-size:13px}
      .oed-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
